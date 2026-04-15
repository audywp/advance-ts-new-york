// Generic Type

function mesinKopi<TJenisKopi, TJenisAir, TSuhu>(jenisKopi: TJenisKopi, jenisAir: TJenisAir) {
  return jenisKopi;
}

mesinKopi<number, string, number>(20, 'susu');

// Challenge

// buat function menerima 2 argumen,
// argumen pertama number dalam bentuk string eg("20", "16")
// argumen kedua nya number eg(20, 16), lalu
// return hasil penjumlahan kedua nya

// contoh penjumlahan("20", 15) should return 35.

function tesHitung<Tstring, Tnumber>(string: Tstring, number: Tnumber) {
  return Number(string) + Number(number);
}

function hitungAngka<TAngkasatu, TAngkadua>(angkaSatu: TAngkasatu, angkaDua: TAngkadua) {
  let angka1: number = Number(angkaSatu);
  let angka2: number = Number(angkaDua);
  // let angka = angkaSatu;
  // let angkaConv:  = angka;
  return angka1 + angka2;
}
console.log(hitungAngka<string, number>('20', 15));
console.log(tesHitung<string, number>('20', 15));
console.log(tesHitung<string, number>('40', 60));

// function dimana type nya harus punya length

function totalHobby<TTotalHobby extends { length: number }>(listHobby: TTotalHobby) {
  return listHobby.length;
}

totalHobby(['makan', 'tidur', 'makan', 'scroll tiktok']);

function jenisHewan<TJenisHewan extends { name: string; age: number }>(hewan: TJenisHewan) {}

jenisHewan({ name: 'audy', age: 20 });

interface IHewan {
  name: string;
  jumlahKaki: number;
  habitat?: 'darat' | 'air' | 'amfibi';
  jenisMakanan?: 'Herbivora' | 'Karnivora' | 'Omnivora';
  reproduksi: 'Mamalia' | 'Bertelur';
}

// Pick, Omit, Partial, Required, ReadOnly, Record
type THewanLaut = Pick<IHewan, 'name' | 'jumlahKaki'>;
// {
//     name : string;
//     jumlahKaki: number
// }

const paus: THewanLaut = {
  jumlahKaki: 0,
  name: 'paus',
};

// Omit
type THewanOmnivora = Omit<IHewan, 'habitat' | 'name'>;

const monkey: THewanOmnivora = {
  jumlahKaki: 2,
  jenisMakanan: 'Omnivora',
  reproduksi: 'Mamalia',
};

// Partial
type THewanMamalia = Partial<IHewan>;

const kucing: THewanMamalia = {
  name: 'Kucing',
  jenisMakanan: 'Omnivora',
};

const ular: IHewan = {
  reproduksi: 'Bertelur',
  jenisMakanan: 'Omnivora',
  jumlahKaki: 0,
  habitat: 'darat',
  name: 'Ular',
};

// readonly
type TPickHewanKarnivora = Pick<IHewan, 'name'>;
type THewanKarnivora = Readonly<TPickHewanKarnivora>;

// Record
// biasanya di pakai untuk type object

// type TUser = Record<'saldo' | 'alamat', string | number>;

// const User: TUser = {
//   saldo: 'dua puluh ribu',
//   alamat: 'jalan jalan',
// };

// type TMakanan = {
//   name: string;
//   isBerkuah?: boolean;
//   bahanDasar: string[];
// };

// const soto: TMakanan = {
//   name: 'soto',
//   bahanDasar: ['toge', 'ayam', 'kaldu'],
// };

// Challenge

type TUser = {
  username: string;
  email: string;
  password: string;
  saldo: number;
  address?: string;
  hobby: string[];
  fullName: string;
};

// 1. Ada case dimana aku ingin membuat type, tapi gak boleh keliatan passwordnya. terus hanya menampilkan full name, dan email.
// 2. buat type, dimana address nya boleh kosong / tidak diisi.

// 3. buat type admin User, dimana dia menginherit semua isi TUser, lalu tambahkan isAdmin sebagai boolean, hasil akhirnya harus jadi (bisa gunakan extends)
// hasil case nomor 3
// type TUserAdmin = {
//   username: string;
//   email: string;
//   password: string;
//   saldo: number;
//   address: string;
//   hobby: string[];
//   fullName: string;
//   isAdmin: boolean;
// };

// nomor 1
type TNewUser = Pick<TUser, 'fullName' | 'email'>;

// nomor 3
// extends
interface INewUser extends TUser {
  isAdmin: boolean;
}

// &
type TUserAdmin = TUser & {
  isAdmin: boolean;
};

// conditional Type
type TStringAtauNumber<TValue> = TValue extends string ? string : TValue extends boolean ? boolean : number;
type TIsAdmin<TAdmin> = TAdmin extends 'admin' ? 'yes' : 'no';
type TIsBoolean<T> = T extends boolean ? boolean : string;

type TCheckData<TData> = TData extends Record<'name', string> ? TData : undefined;

const myName: TStringAtauNumber<boolean> = true;

const checkIsAdmin: TIsAdmin<'admin'> = 'yes';
const myAddress: TIsBoolean<string> = 'jalan jalan';

const dataUser: TCheckData<{ name?: 'audy' } | undefined> = undefined;

// ReturnType, Awaited, Parameters
function mesinCuci(objBaju: string[]): number {
  return 20;
}

async function dataDariBe(): Promise<string> {
  return 'selesai';
}

type TDataBE = Awaited<ReturnType<typeof dataDariBe>>;

const response: TDataBE = 'audy';
