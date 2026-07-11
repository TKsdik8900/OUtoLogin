(function() {
    console.log("KOAN Auto Extend 起動");
    
    setInterval(function() {
        if (typeof extendSession === "function") {
            extendSession();
            console.log("セッション延長:", new Date().toLocaleTimeString());
        } else {
            console.log("extendSession が見つかりません");
        }
    }, 1 * 60 * 1000); // 1分おきに実行
})();