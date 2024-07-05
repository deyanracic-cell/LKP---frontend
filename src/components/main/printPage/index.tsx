
const css = `
    body {
        background: rgb(204,204,204);
        font: Roboto;
        font-size: 10px;
    }
    div[data-size=A4] {
        background: white;
        display: block;
        padding: 1cm
    }

    @page WideMarginPage {
        size: A4;
        padding: 1cm
    }
    @page { 
		margin: 0 !important;
		padding: 0 !important;
		position: relative;
		page-break-inside: avoid;
		size: 29.7cm 21cm;
		zoom: 1.0;
	}
    @media print {
        body, div[data-size=A4] {
            box-shadow: 0;
            padding: 0.3cm;
            max-height: 100vh; max-width: 100vw; br { page-break-before: always; }
        }
        a[href]:after { content: none; }
        @page { margin: 0; padding: 1cm;}

        .wide-section {
            page: WideMarginPage;
        }   
            
        // .pagebreak {
        //     page-break-after: always;
        // }
    }

    table {font-size:14px;border-width:0px;width:100%;border-collapse: collapse}
    td {min-width: 25px; border: 1px solid black;font-size:12x;}
    th {min-width: 25px; border: 1px solid black;}
    .td_center {
        text-align: center;
    }
    .print-right {
        max-width: 9em;
        margin-left: auto;
    }
    print-tamplate td {
        border: 1px solid black;
        font-size:12x;
    }
    .print-tamplate th {
        border: 1px solid black;
    }
    .print-title {
        font-weight: bold;
    }
    .wrapper {
        display: flex;
        flex-direction: row;
        
    }
    .arround-left {
        float: left;
        margin: 0 1.5%;
        width: 50%;
        
    }
    .arround-right {
        float: right;
        margin: 0 1.5%;
        width: 50%;
        
    }
    .space-around {
        justify-content: space-around;
    }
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