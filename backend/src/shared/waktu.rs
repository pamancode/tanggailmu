/// Waktu sekarang dalam milidetik sejak 1970 (sama dengan Date.now() di JavaScript).
pub fn sekarang() -> i64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_millis() as i64)
        .unwrap_or(0)
}
