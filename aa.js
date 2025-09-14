    const form = document.getElementById("FormSaya"); 
    const hasil = document.getElementById("wkyy"); 
    
    form.addEventListener("submit", function(dahtau) {
      dahtau.preventDefault(); 

      var di = "bangku";
      const nama = document.getElementById("nama").value;
      const pelajaran = document.getElementById("pelajaran").value;
      const minuman = document.getElementById("minuman").value;
      

     
      hasil.style.display = "block";
      hasil.innerHTML = `
        <h2>DATA PRIBADI</h2>
        <p></b>${nama} sedang belajar ${pelajaran} untuk semester 2 yang akan datang,ia belajar sambil meminum ${minuman} di  ${di}</p> 
        <p>lalu ia berdiri dari ${di} untuk mengmabil  ${minuman} lagi yang udah habis lalu kembali lagi ke ${di}</p?>
        <p>sesudah belajar ${pelajaran} ia ke kasur dan bobo mimpi jadi orang kaya seraya raya nya</p>
        
      `;
    });
