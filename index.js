console.log("Generador CV básico");


document.querySelector("#btnGenerar").addEventListener("click", function(){

    let nombre = document.querySelector("#nombre").value;
    let apellidos = document.querySelector("#apellidos").value;
    let email = document.querySelector("#email").value;
    let tel = document.querySelector("#telefono").value; 
    let sobreMi = document.querySelector("#sobreMi").value;
    let foto = document.querySelector("#fotoUrl").value;
    let color = document.querySelector("#accentColor").value;
    
    let skHtml = document.querySelector("#skHtml").checked;
    let skCss = document.querySelector("#skCss").checked;
    let skJs = document.querySelector("#skJs").checked;
    let skGit = document.querySelector("#skGit").checked;
    let skSql = document.querySelector("#skSql").checked;
    let skLinux = document.querySelector("#skLinux").checked;

    let empresa1 = document.querySelector("#expEmpresa1").value;
    let puesto1 = document.querySelector("#expPuesto1").value;
    let anos1 = document.querySelector("#expAnos1").value;

    let empresa2 = document.querySelector("#expEmpresa2").value;
    let puesto2 = document.querySelector("#expPuesto2").value;
    let anos2 = document.querySelector("#expAnos2").value;

    let empresa3 = document.querySelector("#expEmpresa3").value;
    let puesto3 = document.querySelector("#expPuesto3").value;
    let anos3 = document.querySelector("#expAnos3").value;

    let centro1 = document.querySelector("#eduCentro1").value;
    let titulo1 = document.querySelector("#eduTitulo1").value;
    let ano1 = document.querySelector("#eduAno1").value;

    let centro2 = document.querySelector("#eduCentro2").value;
    let titulo2 = document.querySelector("#eduTitulo2").value;
    let ano2 = document.querySelector("#eduAno2").value;

    let textoCV = "";


    textoCV += "<h2>" + nombre +" "+ apellidos+"</h2>";
    textoCV += "<p>"+email+" - "+tel+"</p>";
    textoCV += "<img src='"+foto+"' />";

    textoCV += "<h3>Sobre mi</h3>"; 
    textoCV += "<p>"+sobreMi+"</p>";

    textoCV += "<h3>Skills</h3><ul>";
    if(skHtml == true) textoCV += "<li>HTML</li>";
    if(skCss == true) textoCV += "<li>CSS</li>";
    if(skJs == true) textoCV += "<li>JavaScript</li>";
    if(skGit == true) textoCV += "<li>Git</li>";
    if(skSql == true) textoCV += "<li>SQL</li>";
    if(skLinux == true) textoCV += "<li>Linux</li>";
    textoCV += "</ul>";

    textoCV += "<h3>Experiencia</h3><table border=1>";
    textoCV += "<tr><th>Empresa</th><th>Puesto</th><th>Años</th></tr>";
    textoCV += "<tr><td>"+empresa1+"</td><td>"+puesto1+"</td><td>"+anos1+"</td></tr>";
    textoCV += "<tr><td>"+empresa2+"</td><td>"+puesto2+"</td><td>"+anos2+"</td></tr>";
    textoCV += "<tr><td>"+empresa3+"</td><td>"+puesto3+"</td><td>"+anos3+"</td></tr>";
    textoCV += "</table>";

    textoCV += "<h3>Formacion</h3><table border='1'>";
    textoCV += "<tr><th>Centro</th><th>Titulo</th><th>Año</th></tr>";
    textoCV += "<tr><td>"+centro1+"</td><td>"+titulo1+"</td><td>"+ano1+"</td></tr>";
    textoCV += "<tr><td>"+centro2+"</td><td>"+titulo2+"</td><td>"+ano2+"</td></tr>";
    textoCV += "</table>";


    document.querySelector("#cvPreview").innerHTML = textoCV;


});

