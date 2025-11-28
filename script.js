const announcements=["Mid-sem exam soon","Fee deadline extended"];
const todayClasses=["9AM OS","11AM DBMS"];
announcements.forEach(t=>{let li=document.createElement('li');li.textContent=t;announcementList.appendChild(li);});
todayClasses.forEach(t=>{let li=document.createElement('li');li.textContent=t;classList.appendChild(li);});
loginForm.addEventListener("submit",e=>{
e.preventDefault();
studentName.textContent="KL Student";
studentReg.textContent=regNo.value;
loginSection.classList.add("hidden");
profileSection.classList.remove("hidden");
});
logoutBtn.addEventListener("click",()=>{
profileSection.classList.add("hidden");
loginSection.classList.remove("hidden");
});
