
import PrintPage from "components/main/printPage"
import ReactDOMServer from 'react-dom/server'

export function printPage(title: string, body: JSX.Element){
    const mywindow = window.open('');
    if (!mywindow) {
        return;
    }
    const html = PrintPage(title, body)
    mywindow.document.write(ReactDOMServer.renderToString(html));
    console.log(ReactDOMServer.renderToString(html))
    mywindow.document.close();
    return;
}