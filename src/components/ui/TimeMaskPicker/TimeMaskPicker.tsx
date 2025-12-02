// TimeMaskPicker.tsx
import { CSSProperties, useEffect, useRef, useState } from 'react';
import InputMask from 'react-input-mask';

import { Input, TimePicker } from 'antd';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';

export type TimeMaskPickerProps = {
    value: Dayjs | null;
    onChange: (v: Dayjs | null) => void;
    placeholder?: string;
    size?: 'small' | 'middle' | 'large';
    disabled?: boolean;
    className?: string;
    style?: CSSProperties;
    /** Показать крестик очистки в инпуте */
    allowClear?: boolean;
    /** Что делать с попапом при очистке: закрыть / переоткрыть / пересмонтировать */
    clearStrategy?: 'close' | 'reopen' | 'remount';
};

const HHMM = 'HH:mm';
const isHHmm = (s: string) => /^\d{2}:\d{2}$/.test(s);
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export const TimeMaskPicker = ({
    value,
    onChange,
    placeholder = 'чч:мм',
    size = 'small',
    disabled,
    className,
    style,
    clearStrategy = 'close',
}: TimeMaskPickerProps) => {
    const wrapRef = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);
    const [focused, setFocused] = useState(false);
    const [text, setText] = useState<string>('');
    const lastSelectRef = useRef<Dayjs | null>(null);

    const [pickerKey, setPickerKey] = useState(0);

    // eslint-disable-next-line no-nested-ternary
    const display = focused || open ? text : value ? value.format(HHMM) : '';

    useEffect(() => {
        if (!(focused || open)) setText(value ? value.format(HHMM) : '');
    }, [value, focused, open]);

    useEffect(() => {
        const onDocDown = (e: MouseEvent) => {
            if (!open) return;
            const t = e.target as Node;
            if (wrapRef.current?.contains(t)) return;
            if ((t as HTMLElement).closest('.ant-picker-dropdown')) return;
            setOpen(false);
        };
        document.addEventListener('mousedown', onDocDown);
        return () => document.removeEventListener('mousedown', onDocDown);
    }, [open]);

    const computeFromMask = (s: string, prev: Dayjs | null) => {
        const [hStr = '', mStr = ''] = s.split(':');
        const hDigits = hStr.replace(/_/g, '');
        const mDigits = mStr.replace(/_/g, '');

        if (!hDigits && !mDigits) return { val: null, complete: false };

        let hours = prev ? prev.hour() : 0;
        let minutes = prev ? prev.minute() : 0;

        if (hDigits) hours = clamp(parseInt(hDigits, 10) || 0, 0, 23);
        if (mDigits.length === 2) minutes = clamp(parseInt(mDigits, 10) || 0, 0, 59);
        if (!prev && mDigits.length < 2) minutes = 0;

        const base = (prev ?? dayjs().startOf('day'))
            .hour(hours)
            .minute(minutes)
            .second(0)
            .millisecond(0);

        return {
            val: base,
            complete: hDigits.length === 2 && mDigits.length === 2,
        };
    };

    const focusAndSetCaret = (pos: number) => {
        const el = wrapRef.current?.querySelector('input') as HTMLInputElement | null;
        if (!el) return;
        el.focus();
        // двойной RAF — надежнее для некоторых браузеров
        requestAnimationFrame(() => requestAnimationFrame(() => el.setSelectionRange(pos, pos)));
    };

    const handleClear = () => {
        setOpen(false);
        setText('');
        lastSelectRef.current = null;
        onChange(null);

        if (clearStrategy === 'close') setOpen(false);
        else if (clearStrategy === 'reopen') {
            setOpen(false);
            requestAnimationFrame(() => {
                setPickerKey((k) => k + 1);
                setOpen(true);
            });
        } else if (clearStrategy === 'remount') {
            setPickerKey((k) => k + 1);
        }

        // 👉 ставим каретку в начало
        requestAnimationFrame(() => {
            const el = wrapRef.current?.querySelector('input') as HTMLInputElement | null;
            if (el) {
                el.focus();
                requestAnimationFrame(() => el.setSelectionRange(0, 0));
            }
        });
    };

    // --- фикс Backspace: удаляем цифры справа-налево, перескакивая через двоеточие ---
    const handleMaskedBackspace = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key !== 'Backspace' || e.ctrlKey || e.metaKey || e.altKey) return;

        const el = e.currentTarget as HTMLInputElement;
        const start = el.selectionStart ?? 0;
        const end = el.selectionEnd ?? 0;

        // если есть выделение — отдадим управление браузеру/маске
        if (start !== end) return;

        // нечего удалять
        if (start === 0) {
            e.preventDefault();
            return;
        }

        const s = (text ?? '').padEnd(5, '_'); // "12:34", "__:__"
        // позиция для удаления — символ слева от каретки
        let i = start - 1;

        // если это двоеточие — перескакиваем через него
        if (s[i] === ':') i -= 1;

        // на самых левых позициях может стать -1
        if (i < 0) {
            e.preventDefault();
            focusAndSetCaret(0);
            return;
        }

        // заменяем цифру на подчёркивание, двоеточие не трогаем
        const arr = s.split('');
        if (arr[i] !== ':') {
            arr[i] = '_';
        }

        const newS = arr.join('');
        e.preventDefault(); // полностью берём управление на себя
        setText(newS);

        // обновим внешнее значение
        const { val } = computeFromMask(newS, value);
        onChange(val);

        // ставим каретку на позицию удалённой цифры (после возможного прыжка через ':')
        focusAndSetCaret(i);
    };

    return (
        <div ref={wrapRef} style={{ position: 'relative', width: '100%' }} className={className}>
            <InputMask
                mask="99:99"
                maskChar="_"
                value={display}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    const s = e.target.value;
                    setText(s);

                    // "__:__" — игнорим, чтобы не триггерить required
                    if (s.replace(/[_:]/g, '') === '') {
                        onChange(null);
                        return;
                    }

                    if (s === '') {
                        handleClear();
                        return;
                    }

                    const { val } = computeFromMask(s, value);
                    onChange(val);
                }}
                onFocus={() => {
                    setFocused(true);
                    setOpen(true); // ← открываем по фокусу
                    setText(value ? value.format(HHMM) : '');
                    lastSelectRef.current = value;
                }}
                onBlur={() => {
                    setFocused(false);
                    if (!isHHmm(text)) setText(value ? value.format(HHMM) : '');
                }}
                disabled={disabled}
            >
                {/* @ts-ignore */}
                {(inputProps) => (
                    <Input
                        {...inputProps}
                        size={size}
                        placeholder={placeholder}
                        style={style}
                        disabled={disabled}
                        allowClear
                        onClear={handleClear}
                        onKeyDown={handleMaskedBackspace} // ← фикс прыгающей каретки
                        onDoubleClick={(e) => {
                            const el = e.currentTarget as HTMLInputElement;
                            requestAnimationFrame(() => el.select());
                        }}
                    />
                )}
            </InputMask>

            <TimePicker
                key={pickerKey}
                open={open}
                value={value}
                onOpenChange={(o) => {
                    setOpen(o);
                    if (!o) lastSelectRef.current = null;
                }}
                onChange={(d) => {
                    if (d) {
                        onChange(d);
                        setText(d.format(HHMM));
                        setOpen(false);
                    }
                }}
                format={HHMM}
                style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0,
                    pointerEvents: 'none',
                    width: '100%',
                    height: '100%',
                }}
            />
        </div>
    );
};
