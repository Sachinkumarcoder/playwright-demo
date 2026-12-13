const Exceljs = require('exceljs');
const path = require('path')

async function getExcelData() {
    let roww;
    let columnn;
    
    const workbook = new Exceljs.Workbook();
    await workbook.xlsx.readFile(path.join(__dirname, "..", "..","testdata", "download.xlsx"));
    const worksheet = workbook.getWorksheet('sheet1');
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, columnNumber) => {
            // console.log(cell.value);
            if(cell.value === 'Apple'){
                roww = rowNumber;
                columnn = columnNumber
                console.log(rowNumber);
                console.log(columnNumber);
            }
        })
    });

    const cell = worksheet.getCell(roww, columnn);
    cell.value = "Iphone";
    await workbook.xlsx.writeFile(path.join(__dirname, "..", "..","testdata", "download.xlsx"));

}

getExcelData();