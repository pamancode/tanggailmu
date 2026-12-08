use std::{
    io::{Read, Write},
    net::TcpStream,
    time::Duration,
};

/// Cek sederhana tanpa dependensi tambahan: GET /api/v1/system/health ke server lokal.
/// Mengembalikan exit code 0 jika sehat.
pub fn run() -> i32 {
    let port = std::env::var("PORT").unwrap_or_else(|_| "8080".into());
    let addr = format!("127.0.0.1:{port}");
    let Ok(mut stream) = TcpStream::connect_timeout(&addr.parse().unwrap(), Duration::from_secs(3))
    else {
        return 1;
    };
    let _ = stream.set_read_timeout(Some(Duration::from_secs(3)));
    let req = "GET /api/v1/system/health HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n";
    if stream.write_all(req.as_bytes()).is_err() {
        return 1;
    }
    let mut buf = [0u8; 16];
    match stream.read(&mut buf) {
        Ok(n) if String::from_utf8_lossy(&buf[..n]).contains(" 200") => 0,
        _ => 1,
    }
}
