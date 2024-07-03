
const css = `
    body {
        background: rgb(204,204,204);
        font: Roboto;
        font-size: 10px;
    }
    div[data-size=A4] {
        background: white;
        width: 21cm;
        display: block;
        margin: 0 auto;
        margin-bottom: 0.5cm;
        padding: 0.5cm
    }
    @media print {
        body, div[data-size=A4] {
            margin: 0;
            box-shadow: 0;
            padding: 0;
        }
        @media print {
        a[href]:after { content: none; }
        @page { margin: 0; }
  }
    }
    table {font-size:14px;border-width:0px;width:100%;border-collapse: collapse}
    td {border: 1px solid black;font-size:12x;}
    th {border: 1px solid black;}
`
const PrintPage = (title: string, body: JSX.Element) => (
    <html>
        <head>
            <title>{title}</title>
            <style>{css}</style>
        </head>
        <body>
            <div data-size="A4" >
                {body}
            </div>
        </body>
    </html>
  )

export default PrintPage