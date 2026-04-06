const app=document.getElementById('app');

app.innerHTML=`
<div class="container" id="proposal">
<h1>HELP REFRIGERAÇÃO</h1>
<p>Orçamento profissional</p>

<label>Cliente</label>
<input id="cliente">

<label>Valor</label>
<input id="valor" type="number">

<button class="primary" onclick="gerarPDF()">Gerar PDF</button>
<button class="green" onclick="enviarWhats()">Enviar WhatsApp</button>
</div>`;

function gerarPDF(){
html2canvas(document.getElementById('proposal')).then(canvas=>{
const img=canvas.toDataURL('image/png');
const pdf=new jspdf.jsPDF();
pdf.addImage(img,'PNG',10,10,180,0);
pdf.save('orcamento.pdf');
});
}

function enviarWhats(){
const cliente=document.getElementById('cliente').value||'cliente';
const valor=document.getElementById('valor').value||0;
const msg=`Olá, ${cliente}! Seu orçamento ficou em R$ ${valor}.`;
window.open(`https://wa.me/91989590345?text=${encodeURIComponent(msg)}`);
}
