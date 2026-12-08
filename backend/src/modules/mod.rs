//! Modul-modul domain. Aturan antarmodul:
//! - Modul lain hanya boleh memakai item yang di-`pub use` di `mod.rs` modul tersebut.
//! - Detail internal (penyimpanan, validasi, handler) tetap privat di dalam modul.

pub mod akun;
pub mod sinkron;
pub mod system;
