function block() {
    if (/^\/(shorts|reels?)(\/|$)/.test(location.pathname)) {
        location.replace("/");
    }
}
console.log("block.js loaded");
block();
setInterval(block, 500);
