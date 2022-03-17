export function getScrollPaginationTable(classParent: string, idTable: string){
    let divCom = document.getElementsByClassName(classParent)[0]
    let divTbl = document.getElementById(idTable)
    let yTblHead = 0
    let yDivComm = 0
    let yDivAfter = 0
    let divTr
    let pagination 
    let heightScroll
    if (divCom) {
        yDivComm = divCom.getBoundingClientRect().bottom
        if (divTbl) {
            yTblHead = divTbl
                .getElementsByClassName('ant-table-thead')[0]
                .getBoundingClientRect().bottom
            divTr = divTbl.getElementsByClassName('ant-table-row')
        }
        let divAfter= divCom.getElementsByClassName('ant-table-pagination')[0]
        if (divAfter){
            yDivAfter= divAfter.getBoundingClientRect().height 
        }
        heightScroll = yDivComm - yTblHead - yDivAfter
        // setScroll(heightScroll)
        if (divTr && divTr?.length) {
            let hTr = divTr[0].clientHeight
            pagination = Math.floor((heightScroll - 10) / hTr)
        }
    }
    return {pagination: pagination, scroll: heightScroll}
}