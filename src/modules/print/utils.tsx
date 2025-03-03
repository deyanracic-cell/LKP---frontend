import PrintPage from "components/main/printPage"
import ReactDOMServer from "react-dom/server"

const printStyles = `
        table th{
            font-size: 12px;
        }
        table td{
            font-size: 12px;
        }
        .WorkRatingCompletedTemplate__tableHeaderTitle{
            margin: 0px;
            font-size: 12px;
        }`

export function printPage(title: string, body: JSX.Element) {
    const mywindow = window.open("")
    if (!mywindow) {
        return
    }
    const html = PrintPage(title, body)
    // mywindow.document.write(ReactDOMServer.renderToString(html))
    mywindow.document.write(`
            <html>
                <head>
                    <title>${title}</title>
                    <style>
                        ${printStyles}
                    </style>
                </head>
                <body>
                    ${ReactDOMServer.renderToString(html)}
                </body>
            </html>
         `)

    mywindow.document.close()
    // return
}
