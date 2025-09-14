     var hasil = document.getElementById("lalala");
    hasil.innerHTML = '<h4>Projek 1</h4>';


  var cerita = "Cerita";   
    var paragraf = "ketika pulang sekolah saya jalan-jalan liat pemadangan Alam";
    let paragraf2 = "hari yang indah tiba tiba masuk isekai dan jadi mc ";
    var paragraf3 = "berkelana di dunia isekai dan membangun rumah serta membuat persawahan dan perternakan";
    var paragraf4 = "ehh tiba tibaa saya membuka mata itu hanya mimpi saya saja";

    var output = document.getElementById("output2");
    output.innerHTML = `
        <h2><span class="label"></span> ${cerita}</h1>
        <p><span class="label"></span> ${paragraf}</p>
        <p><span class="label"></span> ${paragraf2}</p>
        <p><span class="label"></span> ${paragraf3}</p>
        <p><span class="label"></span> ${paragraf4}</p>
    `;
 
    function sayHello() {
      alert("Hello!");
    }
    
    var name = "DIri sendiri";
    var  nama = "wiki syahril";
    var  Kelas = " 12 ";
    var  Hobi = "Ngoding";


    var output = document.getElementById("output");
    output.innerHTML = `
        <h2><span class="label">Biodata</span> ${name}</h1>
        <p><span class="label">Nama:</span> ${nama}</p>
        <p><span class="label">Kelas:</span> ${Kelas}</p>
        <p><span class="label">Hobi:</span> ${Hobi}</p>
          <button onclick="sayHello()">Klik Aku!</button> 
    `;
