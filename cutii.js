class Karyawan { //ini perent atau induknya
  constructor(nama, kuotaCuti) {
    this.nama = nama;
    this.kuotaCuti = kuotaCuti;
  }

  ajukanCuti(jumlahHari, jenisCuti) { //ini method
    if (jumlahHari > this.kuotaCuti) { //klo if fungsinya cek jumlah cuti lebih besr drpda jumlah kuota
      console.log(`${this.nama}: kuota anda tidak cukup untuk mengajukan cuti ini ${jenisCuti}.`);
    } else { 
      this.kuotaCuti -= jumlahHari;
      console.log(`${this.nama}: Pengajuan ${jenisCuti} selama ${jumlahHari} hari disetujui. 
Sisa kuota cuti: ${this.kuotaCuti} hari.`);
    }
  }
}

// 
class CutiTahunan extends Karyawan { 
  constructor(nama) { 
    super(nama, 12);  //untuk manggil perent
  }
}

class CutiSakit extends Karyawan { 
  constructor(nama) {
    super(nama, 2); 
  }
}

class CutiMelahirkan extends Karyawan {
  constructor(nama) {
    super(nama, 90); 
  }
}

const Asep = new CutiTahunan("Asep");
const Amara = new CutiSakit("Amara");
const Nadia = new CutiMelahirkan("Nadia");

Asep.ajukanCuti(6, "Cuti Tahunan");     
Amara.ajukanCuti(4, "Cuti Sakit");       
Nadia.ajukanCuti(75, "Cuti Melahirkan"); 