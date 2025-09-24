const runBtn = document.getElementById("runBtn");
const output = document.getElementById("output");

runBtn.addEventListener("click", () => {
  const html = document.getElementById("htmlCode").value;
  const css = `<style>
      ${document.getElementById("cssCode").value}
      body { color: lime; background: #0d1117; } /* change text color here */
  </style>`;
  const js = `<script>${document.getElementById("jsCode").value}<\/script>`;

  output.srcdoc = html + css + js;
});
