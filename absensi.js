function tampilkanAdmin(){
  const tbody = document.getElementById('dataAbsen');
  tbody.innerHTML = '';

  const data = JSON.parse(localStorage.getItem('absensi')) || [];

  data.forEach(d => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${d.nama}</td>
      <td>${d.waktu}</td>
    `;
    tbody.appendChild(row);
  });
}

function hapusData(){
  if(confirm('Yakin hapus semua data absensi?')){
    localStorage.removeItem('absensi');
    tampilkanAdmin();
  }
}

function exportJSON(){
  const data = localStorage.getItem('absensi') || '[]';
  const blob = new Blob([data], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'absensi.json';
  a.click();
}