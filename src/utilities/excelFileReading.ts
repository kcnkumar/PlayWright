import XLSX from 'xlsx';

export function readExcelSheetwise(sheetName:string){
let workBook= XLSX.readFile("src/testData/ExcelData.xlsx");
   let sheet2 = workBook.Sheets[sheetName];
console.log(workBook.SheetNames)
   if (!sheet2) {
     console.log('Sheet "LoginData" not found');
   }
   // return  XLSX.utils.sheet_to_json(sheet2) as [{ username:string,password:string }];
   return  XLSX.utils.sheet_to_json(sheet2) 
}