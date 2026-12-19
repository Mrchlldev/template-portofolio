// Android/Termux quirk: process.execPath can point at the dynamic linker
// (/apex/com.android.runtime/bin/linker64), which breaks child_process.fork()
// inside Next.js. Restore the real node binary before anything forks.
if (process.argv0 && process.execPath !== process.argv0) {
  process.execPath = process.argv0;
}
