

// to install --> exceljs commands
// npm init exceljs
// import test from "@playwright/test";

// import Exceljs from 'exceljs'

// test("datadriven read",async ()=>{
  
//     const work=new Exceljs.Workbook();
    // await  work.xlsx.readFile("C:/Users/Admin/Desktop/UserData.xlsx")
//     console.log(work.worksheets.map(e=>e.name));
//     const sheet=work.getWorksheet("Sheet1")
//     // get the row from sheet
//     const rows= sheet.getRow(4)//get the particular row
//     console.log(sheet.rowCount);//get the row count
//     console.log(rows.cellCount);//get the particular row of cell count
//     console.log(sheet.columnCount);//get all the column count

//     // to get all the cells from single row data in array 
//     // console.log(sheet.getRow(1).values);
//     // to get the particular data 
//     // console.log(sheet.getRow(2).getCell(2).value);

//     // particular row of all cell data 
//     const row=sheet.getRow(1)
//     row.eachCell((cell)=>{
//         console.log(cell.value);
        
//     })

//     // to get all cells from a all rows in array form 
//     // sheet.eachRow((row,rowNo)=>{
//     //         console.log(row.values);
            
//     // })
//     // to getall with inbuild methods to be iterated 
//     // sheet.eachRow((row,rowNo)=>{
//     //         row.eachCell((cell,cellNo)=>{
//     //                 console.log(cell.value);
                    
//     //         })
//     // })
//     // iterate --> for basis
//     // for(let i=1;i<sheet.rowCount;i++){
//     //     for(let j=1;j<sheet.columnCount;j++){
//     //         console.log(sheet.getRow(i).getCell(j).value);
            
//     //     }
//     // }
    
// })


// import test from "@playwright/test";

// import Exceljs from 'exceljs'

// test("datadriven update",async ()=>{
//     const work = new Exceljs.Workbook()
//     await work.xlsx.readFile("C:/Users/Admin/Desktop/UserData.xlsx")
//    const sheet= work.getWorksheet("Sheet1");
//     // console.log(sheet.getRow(1).getCell(1).value);
//     // updated --> new value to existing cell 
//     // sheet.getRow(1).getCell(1).value="StuId"

//     // multiple cell update 
//     // const row = sheet.getRow(1);
//     // row.getCell(1).value="EmpId"
//     // row.getCell(2).value="EmpName"
//     // row.getCell(3).value="LastName"
//     // row.commit()

//     // to add a row 
//     // sheet.addRow([3,"Tamilselvan",5])

//     // to add in exsiting row (insert,splices)
//     // sheet.insertRow(3,[10,"Prem","Kumar"])
// //    to delete the rows 
//     //  sheet.spliceRows(3,1)
//     // sheet.spliceRows(4,0,[12,"raj","Kumar"])//replace with deletion
//     await work.xlsx.writeFile("C:/Users/Admin/Desktop/UserData.xlsx")
//     console.log("Updated Successfully");
    
    
// })

import test from "@playwright/test";

import Exceljs from 'exceljs'

test("datadriven Create",async ()=>{
    const work = new Exceljs.Workbook();
   const sheet= work.addWorksheet("Details")
    // console.log(sheet.name);
    // sheet.addRow(["id","name","mobileNo"])
    // sheet.addRow([1,"Hari","9876543210"])

    // sheet.getCell("A3").value="300"
    sheet.addRows([
        ["id","name","mobileNo"],
        ["1","hari","9876543278"],
        ["2","kevin","8765432211"]

    ])
    // save the file
    await work.xlsx.writeFile("C:/Users/Admin/Desktop/Aug1.xlsx")
    console.log("Created Succefully");
    
  

})