# NetLab TJKT

Simulator jaringan untuk praktik Teknik Jaringan Komputer dan Telekomunikasi (TJKT) di SMK Negeri 1 Murung Pudak.
Alur kerjanya mirip Packet Tracer: susun topologi, sambung kabel, konfigurasi router/switch lewat CLI gaya IOS atau router MikroTik lewat Winbox, instal Debian 12 atau Windows Server 2019 di server, instal Windows 11 / Ubuntu 24.04 (bisa dual boot) di PC dan laptop, lalu uji dengan ping, PDU, dan mode simulasi.

**Buka aplikasi:** https://netlab-tjkt.rabkaramadhan46.workers.dev/ (Cloudflare)

Alamat cadangan: https://tjktskamuda.github.io/netlab-tjkt/ (GitHub Pages)

## Fitur

- Perangkat: Router 2911, Switch 2960, Router WiFi MikroTik (RB951Ui-2HnD), Access Point, PC, Laptop, Smartphone, Server, Server OS, PC OS, Laptop OS, Internet (ISP)
- Kabel straight, crossover, serial DCE, console, dan otomatis, dengan lampu link
- CLI gaya IOS: VLAN & trunk, router-on-a-stick, static route, RIP, OSPF, DHCP, ACL, Telnet/SSH
- Desktop PC: IP Configuration (dengan rincian network, broadcast, dan biner), Command Prompt, Kalkulator IP, Web Browser, Wi-Fi, Terminal
- Server: DHCP, DNS, HTTP
- MikroTik + simulator Winbox (gaya Winbox v3, RouterOS 6.49):
  - Quick Set, Interfaces, VLAN, Bridge, Interface List
  - Wireless: mode AP/station, Virtual AP, Security Profile WPA/WPA2, Access List, Registration, Scanner
  - IP: Addresses, ARP, DHCP Client/Server/Relay (termasuk DHCP Setup), DNS, Pool, Routes, Services, Neighbors
  - Firewall Filter, NAT (masquerade, dst-nat/port forward, redirect), Address List, Connections
  - Hotspot lengkap dengan Hotspot Setup, user/profil, rate-limit, dan halaman login di Web Browser PC
  - Simple Queue (efeknya terlihat di aplikasi Speed Test), Users, Backup/Restore, Reset Configuration, Log, Safe Mode, Undo
  - Tools: Ping, Traceroute, IP Scan, Netwatch, Bandwidth Test, Telnet; New Terminal dengan CLI RouterOS
  - Web Proxy (`/ip proxy`): Cache Administrator, Access (dst-host, path, method, redirect-to), Cache, Direct, Connections, Cache Contents; proxy transparan lewat NAT redirect atau hotspot Transparent Proxy, dan proxy manual di klien (http dan CONNECT https)
  - Firewall: TLS Host, Content, Layer7 Protocols, Mangle (connection/packet/routing mark), Raw; packet mark dipakai Simple Queue
  - SNTP Client tersinkron ke server NTP di internet simulasi; Logging Actions dengan action disk yang menulis `log.0.txt`/`log.1.txt` di Files
  - Berkas uji unduhan di semua situs internet simulasi, misalnya `http://www.contoh.com/lagu.mp3`
  - Contoh Lab "UKK Paket 4: Keamanan Jaringan WAN"
  - Aplikasi Winbox di Desktop PC: connect lewat MAC (Neighbors) atau IP
  - Menu lain ditampilkan sesuai Winbox asli dengan keterangan "belum disimulasikan"
  - Nyaman di HP: menu ☰ yang lebarnya bisa diubah, jendela penuh layar yang bisa dijadikan jendela biasa (geser dari judul, ubah ukuran dari sudut atau tepi dengan jari), daftar jendela terbuka di bagian bawah
  - Jendela perangkat dan jendela Winbox bisa diubah ukurannya dengan mouse maupun sentuhan, dan diperbesar dengan tombol □
- Internet (ISP): 4 port pelanggan dengan IP publik (DHCP atau statis), DNS publik 8.8.8.8, situs tiruan (google.com, detik.com, deb.debian.org, dll.), paket kecepatan, situs kustom, dan catatan paket IP privat yang ditolak karena belum NAT
- Server OS (kosong saat ditambahkan), pilih DVD instalasi:
  - **Debian 12.15 "bookworm"** (kernel 6.1, kartu jaringan `enp0s3`): installer mode teks (bahasa, lokasi, jaringan DHCP/manual, hostname, root & user, partisi, network mirror, tasksel, GRUB), lalu console dengan bash: nano, apt/apt-get dari DVD/mirror, systemctl, journalctl (rsyslog tidak terpasang bawaan, seperti Debian 12 asli), ip (`-4`, `-br`)/ifup, ping, nslookup/dig, curl, ssh, adduser, su/sudo; layanan bind9, isc-dhcp-server, apache2 (virtual host), openssh-server, dan lainnya. PC bisa SSH ke server.
  - **Windows Server 2019**: Windows Setup (edisi, lisensi, disk, password Administrator), layar kunci, desktop; Server Manager, Add Roles and Features, IP statis lewat Network Connections, Windows Firewall, Command Prompt & PowerShell; konsol DHCP (scope, exclusion, reservation, options), DNS Manager (zona, A, CNAME, MX, PTR, forwarder), IIS Manager (situs, binding host name), AD DS (promote domain controller) dan Active Directory Users and Computers
- Web server:
  - **Debian**: apache2 (virtual host `ServerName`/`ServerAlias`, `Alias`, a2ensite/a2enconf/a2enmod) atau nginx (`server_name`, `root`, `autoindex`); PHP 8.2 (subset: echo, variabel, `$_SERVER`, fungsi string/tanggal, `phpinfo()`), daftar isi folder, halaman galat 403/404 asli; uji dengan Web Browser PC, `curl`, dan `wget`
  - **Windows Server**: IIS (situs, binding host name, Default Document, Directory Browsing, galat 403.14/404.0/404.3)
- Mail server:
  - **Debian**: Postfix (dialog debconf saat instal dan `dpkg-reconfigure postfix`, `main.cf`, `postconf`, `mailq`, `journalctl -u postfix`, atau `/var/log/mail.log` setelah `apt install rsyslog`), Dovecot IMAP/POP3, `mail`/`sendmail`, uji manual `telnet IP 25`, serta webmail Roundcube (dbconfig dengan MariaDB, `/etc/roundcube/config.inc.php`, Alias Apache)
  - **Windows Server**: unduh dan instal hMailServer (perlu fitur .NET Framework 3.5), hMailServer Administrator (domain, akun, alias, protokol SMTP/POP3/IMAP, IP Ranges & SMTP AUTH, Diagnostics), aturan Windows Firewall untuk port 25/110/143, fitur Telnet Client
  - Record MX di DNS (bind9 maupun DNS Manager) dipakai untuk kirim email antar-server dan antar-domain
  - Aplikasi **Email** di Desktop PC/Laptop (gaya Thunderbird/Outlook: akun IMAP/POP3, SMTP AUTH, kirim, terima, balas, hapus)
- PC OS & Laptop OS (disk NVMe kosong, firmware UEFI dengan Secure Boot dan TPM 2.0), colokkan flashdisk installer:
  - Layar POST, **UEFI Setup** (F2: info hardware, Secure Boot, TPM, Wi-Fi, USB boot, urutan boot), **Boot Menu** (F12), "Boot Device Not Found", GRUB
  - **Windows 11 24H2**: Windows Setup (bahasa, keyboard, setup option, product key, edisi Home/Pro/Education, lisensi, pilih/buat/hapus/format partisi, cek TPM 2.0), lalu OOBE (region, keyboard, jaringan & Wi-Fi, nama perangkat, akun lokal, password, pertanyaan keamanan, privasi); layar kunci, sign-in (lokal dan domain), desktop dengan taskbar tengah, Start, Quick Settings, Win+X, UAC
  - Aplikasi Windows 11: Settings (About/rename, Network & internet dengan Edit IP/DNS, Wi-Fi, Accounts, Access work or school, Windows Update), Terminal (PowerShell & Command Prompt: `ipconfig /all`, `netsh`, `nslookup`, `ssh user@host`, `curl`, cmdlet `Get-NetIPAddress`, `Test-NetConnection`, `Resolve-DnsName`, `Add-Computer`, dll.), Microsoft Edge, Outlook, File Explorer (This PC dengan drive C: dan D:, buat/ganti nama/hapus folder, alamat & pencarian), Notepad (simpan ke C: atau D:), Disk Management (Shrink/Extend/New/Delete/Format), Network Connections, System Properties, Windows Defender Firewall, Control Panel, Run
  - Drive **D:** dibuat lewat Disk Management (Shrink C: → New Simple Volume); isinya tetap ada walau Windows diinstal ulang di C:. Command Prompt mendukung `D:`, `cd`, `dir`, `mkdir`, `rmdir`, `type`
  - **Join domain** Active Directory Windows Server (Windows 11 Pro/Education), login `DOMAIN\user`, password wajib ganti, akun cache; komputer tampil di ADUC
  - **Ubuntu 24.04.1 LTS**: GRUB flashdisk, sesi live, installer gaya baru (bahasa, aksesibilitas, keyboard, internet/Wi-Fi, interaktif, aplikasi, driver, *Install alongside Windows* dengan penggeser ukuran, *Erase disk*, *Manual partitioning*, akun, zona waktu, review, slideshow + log), lalu GDM, desktop GNOME 46 (top bar, dock, Quick Settings, menu daya, kunci layar)
  - Aplikasi Ubuntu: Terminal (bash + `ip`, `nmcli`, `resolvectl`, `netplan`, `lsblk`, `fdisk -l`, `efibootmgr`, `update-grub`, `os-prober`, apt), Settings (Wi-Fi, Network dengan IPv4 Manual/DNS, Appearance, About/rename, Date & Time), Files, Text Editor, Firefox, Thunderbird, Disks
  - **Dual boot** kedua urutan (Windows dulu lalu Ubuntu, atau sebaliknya), partisi EFI bersama, urutan boot UEFI (NVRAM), os-prober & `GRUB_DISABLE_OS_PROBER`
  - Bekerja sebagai klien: DHCP/IP statis lewat kabel atau Wi-Fi (WPA2), DNS, web, email, SSH, Windows Firewall memblokir ping masuk
- FTP:
  - **Server-PT**: layanan FTP gaya Packet Tracer (tab Layanan → FTP, akun `cisco`/`cisco`, izin Write/Read/Delete/Rename/List, daftar file)
  - **Debian**: vsftpd (`anonymous_enable`, `local_enable`, `write_enable`, `chroot_local_user` + `allow_writeable_chroot`) atau ProFTPD, login dengan user Linux
  - **MikroTik**: `/ip service ftp`, file backup dan `.rsc` bisa diunduh lalu diunggah lagi (restore/import)
  - Klien: `ftp` di Command Prompt PC-PT dan di Command Prompt/PowerShell Windows 11 (login, `ls`, `dir`, `get`, `put`, `cd`, `lcd`, `mkdir`, `delete`, `rename`, `bye`)
  - Windows 11: Edge membuka `ftp://` (tanpa diubah ke http://) sebagai daftar file; File Explorer membuka `ftp://` (Log On As, folder, New folder, Rename, Delete, Copy/Paste antara PC dan server)
- HTTPS, DNS & monitoring di Debian (untuk soal UKK):
  - HTTPS Apache: `a2enmod ssl` (dengan dependensinya), situs `default-ssl` dengan sertifikat snakeoil, `make-ssl-cert`, `openssl` (`req -x509`, `genrsa`, `x509`, `rsa`, `s_client`); port 443 di `ss -tlnp`; `curl`/`wget` menolak sertifikat self-signed tanpa `-k`/`--no-check-certificate`; Edge dan Firefox menampilkan peringatan sertifikat dan detail sertifikat
  - BIND: `acl`, `allow-query`, `allow-recursion`, `recursion no` diterapkan (klien di luar ACL mendapat *Query refused*), tercatat di `journalctl -u named`
  - SNMP: `/snmp` dan `/snmp community` di MikroTik (CLI & Winbox), paket `snmp`/`snmpd` di Debian (`snmpwalk`, `snmpget`, `snmpgetnext`, `snmpbulkwalk`, `snmpd.conf` Net-SNMP 5.9 asli: agentaddress, view, rocommunity)
  - MariaDB 10.11: klien `mysql` interaktif (CREATE DATABASE/USER, GRANT, SHOW, USE, SELECT user,host, `source`) dan impor `zcat … | mysql`
  - **Zabbix 6.0 LTS**: dari repositori Debian 12 (`zabbix-server-mysql`, `zabbix-frontend-php`, `zabbix-agent`, impor `{schema,images,data}.sql.gz`, `a2enconf zabbix-frontend-php`) atau dari repo resmi repo.zabbix.com (`zabbix-release_6.0-5+debian12_all.deb`, `zabbix-apache-conf`, `zabbix-sql-scripts`); `zabbix_get`; wizard instalasi 6.0, login Admin/zabbix, tampilan 6.0 dengan menu samping (bisa dilipat di HP): Global view, Problems, Hosts, Latest data, Graphs, System information, Host groups, Templates (Linux by Zabbix agent, Mikrotik by SNMP, Generic by SNMP, ICMP Ping), Hosts (dialog host: interface agent/SNMP, template, grup baru, macro, tag), Items (preprocessing), Triggers, Graphs (Y axis kiri/kanan), Users, User settings; ketersediaan ZBX/SNMP, LLD prosesor/memori/interface, data CPU & memori yang berubah dari waktu ke waktu
  - `sed` lengkap (`s`, `d`, `p`, alamat baris/regex, `-i`, `-n`, `-E`), `free` dan `/system resource` memakai data CPU/memori yang sama
- Mode Simulasi untuk melihat paket berjalan
- Contoh lab siap pakai (termasuk MikroTik Internet Sekolah, Hotspot & Limit Bandwidth, Internet & Server Debian 12, Windows Server, Web & Mail Server, dan Klien Windows 11 & Ubuntu (Dual Boot)), simpan otomatis, ekspor/impor proyek (.json)
- Bisa dipasang sebagai aplikasi dan dipakai tanpa internet

## Cara memasang di HP

**Android (Chrome)**
1. Buka https://netlab-tjkt.rabkaramadhan46.workers.dev/
2. Ketuk tombol **Pasang** di menu atas, atau menu **⋮** lalu **Instal aplikasi**.

**iPhone / iPad (Safari)**
1. Buka link di **Safari**.
2. Ketuk **Bagikan** (kotak dengan panah ke atas), pilih **Tambahkan ke Layar Utama**, lalu **Tambah**.

**Laptop (Chrome/Edge)**
Klik ikon pasang di ujung kanan kolom alamat.

Setelah dipasang, buka aplikasi sekali saat online supaya semua berkas tersimpan. Berikutnya aplikasi bisa dibuka tanpa internet.

## Membuat file APK Android (opsional)

1. Buka https://www.pwabuilder.com dan masukkan alamat aplikasi di atas.
2. Pilih **Package for stores → Android**, lalu unduh paketnya.
3. File `.apk` bisa dibagikan langsung ke siswa (izinkan "instal dari sumber tidak dikenal"), atau file `.aab` diunggah ke Google Play Console.

## Memperbarui aplikasi

Ganti `index.html` dengan versi baru, lalu naikkan nama versi di baris pertama `sw.js` (misalnya `netlab-tjkt-v19`) agar HP siswa ikut memperbarui salinan offline-nya.

Cukup perbarui di GitHub. GitHub Pages ikut berubah sendiri, dan Worker Cloudflare `netlab-tjkt` menyalin isi cabang `main` paling lama sekitar 5 menit kemudian (penyimpanan KV `netlab-tjkt-berkas`). Berkas yang disalin: `index.html`, `sw.js`, `manifest.webmanifest`, serta ikon dan gambar yang disebut di `sw.js` dan manifest.

## Struktur berkas

| Berkas | Fungsi |
| --- | --- |
| `index.html` | Seluruh aplikasi (satu berkas) |
| `manifest.webmanifest` | Nama, ikon, dan warna aplikasi saat dipasang |
| `sw.js` | Service worker untuk mode offline |
| `icons/` | Ikon aplikasi dari logo MPI TJKT |
| `screenshots/` | Gambar pratinjau di jendela pemasangan |
| `cloudflare/worker.js` | Kode Cloudflare Worker yang menyalin aplikasi ini dari GitHub |

## Catatan

NetLab adalah simulator untuk latihan di kelas. Tampilan dan perintahnya meniru Cisco IOS, MikroTik RouterOS/Winbox, Debian, dan Windows Server, tetapi NetLab bukan produk resmi Cisco, MikroTik, Debian, Microsoft, maupun pembuat perangkat lunak server lain yang ditiru, dan tidak memuat sistem operasi aslinya. Hanya bagian yang berkaitan dengan jaringan yang benar-benar bekerja; menu lain diberi keterangan "tidak disimulasikan". Internet di dalam NetLab juga tiruan: tidak ada koneksi ke situs sungguhan. Email juga hanya berjalan di dalam topologi NetLab (tidak ada SSL/TLS dan tidak bisa mengirim ke alamat email sungguhan). Cisco, MikroTik, RouterOS, Winbox, Debian, Microsoft, Windows Server, Postfix, Dovecot, Roundcube, dan hMailServer adalah merek dagang milik pemiliknya masing-masing.
