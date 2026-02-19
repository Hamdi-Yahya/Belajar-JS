# Belajar JavaScript - Koleksi Latihan & Praktikum

Repositori ini berisi kumpulan file JavaScript untuk pembelajaran Struktur Data dan pemrograman JavaScript.

## Struktur Folder

```
Belajar JavaScript/
├── Latihan1.js - Latihan19.js    # File-file latihan JavaScript dasar
├── Praktikum1.js - Praktikum29.js # File-file praktikum lab
├── Latihan 5/                     # Contoh tipe data JavaScript
│   ├── Array.js
│   ├── Biglnt.js
│   ├── Boolean.js
│   ├── Date.js
│   ├── Function.js
│   ├── Map.js
│   ├── Null.js
│   ├── Number.js
│   ├── Object.js
│   ├── Set.js
│   ├── String.js
│   ├── Symbol.js
│   └── Undefined.js
├── PresentasiADT.js/             # Implementasi ADT (Abstract Data Type)
│   ├── lingkedlist.js            # Linked List
│   ├── queue.js                  # Queue (Antrian)
│   └── stack.js                  # Stack (Tumpukan)
└── README.md                     # File ini
```

## Deskripsi Konten

### Latihan (Latihan1.js - Latihan19.js)
Kumpulan latihan JavaScript yang mencakup:
- **Latihan1.js**: Operator aritmatika, assignment, perbandingan, dan logika
- **Latihan2.js**: Percabangan if-else untuk grading mahasiswa
- **Latihan3.js**: Algoritma FizzBuzz dengan perulangan for
- **Latihan4.js**: Constructor function untuk objek Mahasiswa
- **Latihan5.js**: Semua tipe data JavaScript (String, Number, Boolean, Null, Undefined, Symbol, BigInt, Object, Array, Function, Date, Map, Set)
- **Latihan6.js - Latihan19.js**: Topik-topik JavaScript lanjutan

### Praktikum (Praktikum1.js - Praktikum29.js)
Kumpulan praktikum laboratorium yang mencakup:
- **Praktikum1.js**: Operator dasar JavaScript (var, operator aritmatika, perbandingan, logika)
- **Praktikum2.js**: Operator bitwise
- **Praktikum3.js**: Percabangan (if-else, switch-case)
- **Praktikum4.js - Praktikum29.js**: Topik-topik lanjutan

### Latihan 5/
Folder ini berisi contoh detail untuk setiap tipe data JavaScript:
- **Array.js**: Array dan operasi array
- **Biglnt.js**: Tipe data BigInt untuk angka besar
- **Boolean.js**: Tipe data Boolean (true/false)
- **Date.js**: Manipulasi tanggal dan waktu
- **Function.js**: Function dan arrow function
- **Map.js**: Struktur data Map
- **Null.js**: Tipe data Null
- **Number.js**: Tipe data Number
- **Object.js**: Objek dan propertinya
- **Set.js**: Struktur data Set
- **String.js**: Manipulasi string
- **Symbol.js**: Tipe data Symbol
- **Undefined.js**: Tipe data Undefined

### PresentasiADT.js/
Implementasi Abstract Data Type (ADT) dalam JavaScript:
- **lingkedlist.js**: Implementasi Linked List (Single Linked List)
  - Method: append(), printList()
- **queue.js**: Implementasi Queue (Antrian)
  - Method: enqueue(), dequeue(), front(), isEmpty(), printQueue()
- **stack.js**: Implementasi Stack (Tumpukan)
  - Method: push(), pop(), isEmpty(), printStack()

## Cara Menjalankan

### Menggunakan Node.js
```bash
# Menjalankan file tertentu
node Latihan1.js
node Praktikum1.js

# Menjalankan file di subfolder
node "PresentasiADT.js/lingkedlist.js"
```

### Menggunakan Browser (untuk file HTML)
```bash
# Buka file HTML di browser
Latihan11.html
Latihan12.html
```

## Topik yang Dipelajari

1. **Dasar JavaScript**
   - Variabel (let, const, var)
   - Tipe Data
   - Operator (Aritmatika, Perbandingan, Logika, Bitwise)
   
2. **Kontrol Alur**
   - Percabangan (if-else, switch-case)
   - Perulangan (for, while, do-while)

3. **Fungsi**
   - Function declaration
   - Arrow function
   - Constructor function

4. **Struktur Data**
   - Array
   - Object
   - Map
   - Set

5. **Abstract Data Type (ADT)**
   - Linked List
   - Queue (Antrian)
   - Stack (Tumpukan)
