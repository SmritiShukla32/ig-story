let arr = [
    {
        dp: "https://i.namu.wiki/i/tlfgEZswUHjApEgRwBJKmIGp5apYsmf0lLKJm8_Xv7tumgJ1mBnWOcwemSPNXtBTfDrm6o9FBM05uooa2WkQMA.webp",
        story: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr4At-24dT2nU5vreG1h_rkhaIb5I-Mz7z0paiV_AcTw&s=10"
    },
    {
        dp: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbxGi0LT5Aq5VcCOD44Khx2Zjcf4YTGuUMMX_wlNWoT1H7xBpgQjxDdhHr&s=10",
        story: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9dS4Hz71GF3CjpBhVYoEs0L1U15_lBszJOk6088a9DA&s=10"
    },
    {
        dp: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScHGSiSGMYFrAip2J7sZD8EE0FTtZS6P7AWN76gjwOrQ&s",
        story: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnu6Ddm18y_0HXQi_0XRADb9zDM26qU3-dXnNSVe85Tw&s=10"
    },
    {
        dp: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZSQJeShRx8EwR-6EQrodTdqwa5LHQf23k-nVppbewtw&s=10",
        story: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV-oplKFaXUTkmEGBcwaIKynlK06okrk-puWktrBLTkQ&s=10"
    }
];
let storiyan = document.querySelector("#storiyan");
let clutter = "";
arr.forEach(function(elem, idx) {
    clutter += `
        <div class="story">
            <img id="${idx}" src="${elem.dp}" alt="">
        </div>
    `;
});
storiyan.innerHTML = clutter;

storiyan.addEventListener("click", function(dets) {
    let target = dets.target;
    if (target.tagName === "IMG") {
        let id = target.id;
        document.querySelector("#full-screen").style.display = "block";
        document.querySelector("#full-screen").style.backgroundImage =
            `url(${arr[id].story})`;
        setTimeout(function() {
            document.querySelector("#full-screen").style.display = "none";
        }, 3000);
    }
});                                      