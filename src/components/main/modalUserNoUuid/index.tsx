import {
  Modal,
} from "antd";


export const ModalUserNoUuid: React.FC = () => {
  return (
    <Modal 
      title="Внимание!"
      open={true}
      centered={true}
      closeIcon={false}
      footer={null}
    >
      Пользователь ещё не согласован, попробуйте позднее
    </Modal>
  );
};
