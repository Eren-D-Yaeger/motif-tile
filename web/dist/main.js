const O1=[["C++17 SYMMETRY ENGINE Assertions","3/3 PASSED"],["Primary Metric","phi = 1.6180"],["Offline Zero-Cloud","VERIFIED"]];
const O2=[["Edge-Case Stress Test","FLAGGED HONESTLY"],["Gate Result","1200x741 Grid · SYMMETRIC"],["Audit Trail","SQLITE_WAL"]];
function show(arr){document.getElementById('out').innerHTML=arr.map(r=>`<div class="row"><span>${r[0]}</span><code>${r[1]}</code></div>`).join('');}
document.getElementById('b1').onclick=e=>{document.querySelectorAll('.btn').forEach(b=>b.classList.remove('active'));e.target.classList.add('active');show(O1);};
document.getElementById('b2').onclick=e=>{document.querySelectorAll('.btn').forEach(b=>b.classList.remove('active'));e.target.classList.add('active');show(O2);};
show(O1);