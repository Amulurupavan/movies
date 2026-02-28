/* ================= PDF LIB SETUP ================= */
const { PDFDocument } = PDFLib;

/* ================= MERGE PDF ================= */
async function mergePDF(){
const input=document.getElementById("fileInput");
if(input.files.length<2){
alert("Select at least 2 PDFs");
return;
}

const mergedPdf=await PDFDocument.create();

for(let file of input.files){
const bytes=await file.arrayBuffer();
const pdf=await PDFDocument.load(bytes);
const pages=await mergedPdf.copyPages(pdf,pdf.getPageIndices());
pages.forEach(p=>mergedPdf.addPage(p));
}

const pdfBytes=await mergedPdf.save();
downloadPDF(pdfBytes,"merged.pdf");
}

/* ================= SPLIT PDF ================= */
async function splitPDF(){
const input=document.getElementById("fileInput");
if(!input.files.length){
alert("Select a PDF file");
return;
}

const bytes=await input.files[0].arrayBuffer();
const pdf=await PDFDocument.load(bytes);

const newPdf=await PDFDocument.create();
const [firstPage]=await newPdf.copyPages(pdf,[0]);
newPdf.addPage(firstPage);

const pdfBytes=await newPdf.save();
downloadPDF(pdfBytes,"split.pdf");
}

/* ================= COMPRESS PDF ================= */
async function compressPDF(){
const input=document.getElementById("fileInput");
if(!input.files.length){
alert("Select a PDF file");
return;
}

const bytes=await input.files[0].arrayBuffer();
const pdf=await PDFDocument.load(bytes);

const newPdf=await PDFDocument.create();
const pages=await newPdf.copyPages(pdf,pdf.getPageIndices());
pages.forEach(p=>newPdf.addPage(p));

const pdfBytes=await newPdf.save({ useObjectStreams:true });
downloadPDF(pdfBytes,"compressed.pdf");
}

/* ================= IMAGE TO PDF ================= */
async function imageToPDF(){
const input=document.getElementById("fileInput");
if(!input.files.length){
alert("Select an image");
return;
}

const file=input.files[0];
const reader=new FileReader();

reader.onload=function(e){
const { jsPDF } = window.jspdf;
const pdf=new jsPDF();

const img=new Image();
img.src=e.target.result;

img.onload=function(){
const width=pdf.internal.pageSize.getWidth();
const height=(img.height*width)/img.width;

pdf.addImage(img,"JPEG",0,0,width,height);
pdf.save("image.pdf");
};
};

reader.readAsDataURL(file);
}

/* ================= DOWNLOAD FUNCTION ================= */
function downloadPDF(data,filename){
const blob=new Blob([data],{type:"application/pdf"});
const link=document.createElement("a");
link.href=URL.createObjectURL(blob);
link.download=filename;
document.body.appendChild(link);
link.click();
document.body.removeChild(link);
}
