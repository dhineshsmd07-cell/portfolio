const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();
function animate() {

    ctx.fillStyle = "#2E1065";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    requestAnimationFrame(animate);
}

animate();
function showProjects() {
    var x = document.getElementById("projectList");

    if (x.style.display === "none") {
        x.style.display = "block";
    } else {
        x.style.display = "none";
    }
}
<section>

<h2 id="projects" onclick="showProjects()" style="cursor:pointer;">
    <i class="fas fa-laptop-code"></i> Projects ▼
</h2>

<div id="projectList" style="display:none;">

    <h3>🖼 AI Image Generator</h3>

    <h3>🌦 Weather Application</h3>

    <h3>💻 Collaborative Code Editor</h3>

</div>

</section>