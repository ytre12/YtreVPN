const btnNext = document.getElementById("btn-next");
const btnPrew = document.getElementById("btn-prew");

const rewElement = document.querySelector("#rew-element-div");

const arrOfRev = [`<div class="flex-rev-conteiner">
            <div class="flex-rew-head-conteiner">
                <div class="flex-row-rew">
                    <img src="./img/Ellipse 175.png" alt="Ellipse 175.png">
                        <div>
                            <p class="rew-h1"><b>Viezh Robert</b></p>
                            <p class="small-text-head" style="font-size: 14px; margin-top: 0px; margin-left: 10px;">Warsaw, Poland</p>
                        </div>
                </div>
            
                <div class="flex-row-rew">
                    <p>4.5</p>
                    <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14.1891 6.41802L10.2219 5.84146L8.44844 2.24615C8.4 2.14771 8.32031 2.06802 8.22187 2.01959C7.975 1.89771 7.675 1.99927 7.55156 2.24615L5.77812 5.84146L1.81094 6.41802C1.70156 6.43365 1.60156 6.48521 1.525 6.56334C1.43244 6.65847 1.38143 6.78646 1.38319 6.91918C1.38495 7.0519 1.43933 7.1785 1.53437 7.27115L4.40469 10.0696L3.72656 14.0211C3.71066 14.1131 3.72083 14.2076 3.75592 14.294C3.79102 14.3805 3.84963 14.4554 3.92511 14.5102C4.00059 14.565 4.08992 14.5976 4.18297 14.6042C4.27602 14.6108 4.36907 14.5913 4.45156 14.5477L8 12.6821L11.5484 14.5477C11.6453 14.5993 11.7578 14.6165 11.8656 14.5977C12.1375 14.5508 12.3203 14.293 12.2734 14.0211L11.5953 10.0696L14.4656 7.27115C14.5437 7.19459 14.5953 7.09459 14.6109 6.98521C14.6531 6.71177 14.4625 6.45865 14.1891 6.41802Z" fill="#FEA250"/>
                    </svg>
                </div>
            </div>
            <div>
                <p class="" style="width: 320px;">
                “Wow... I am very happy to use this VPN, it turned out
                 to be more than my expectations and so far there
                 have been no problems. LaslesVPN always the best”.
                </p>
            </div>
        </div>`,
        `<div class="flex-rev-conteiner">
            <div class="flex-rew-head-conteiner">
                <div class="flex-row-rew">
                    <img src="./img/Ellipse 175.png" alt="Ellipse 175.png">
                        <div>
                            <p class="rew-h1"><b>Yessica Christy</b></p>
                            <p class="small-text-head" style="font-size: 14px; margin-top: 0px; margin-left: 10px;">Shanxi, China</p>
                        </div>
                </div>
            
                <div class="flex-row-rew">
                    <p>4.5</p>
                    <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14.1891 6.41802L10.2219 5.84146L8.44844 2.24615C8.4 2.14771 8.32031 2.06802 8.22187 2.01959C7.975 1.89771 7.675 1.99927 7.55156 2.24615L5.77812 5.84146L1.81094 6.41802C1.70156 6.43365 1.60156 6.48521 1.525 6.56334C1.43244 6.65847 1.38143 6.78646 1.38319 6.91918C1.38495 7.0519 1.43933 7.1785 1.53437 7.27115L4.40469 10.0696L3.72656 14.0211C3.71066 14.1131 3.72083 14.2076 3.75592 14.294C3.79102 14.3805 3.84963 14.4554 3.92511 14.5102C4.00059 14.565 4.08992 14.5976 4.18297 14.6042C4.27602 14.6108 4.36907 14.5913 4.45156 14.5477L8 12.6821L11.5484 14.5477C11.6453 14.5993 11.7578 14.6165 11.8656 14.5977C12.1375 14.5508 12.3203 14.293 12.2734 14.0211L11.5953 10.0696L14.4656 7.27115C14.5437 7.19459 14.5953 7.09459 14.6109 6.98521C14.6531 6.71177 14.4625 6.45865 14.1891 6.41802Z" fill="#FEA250"/>
                    </svg>
                </div>
            </div>
            <div>
                <p class="" style="width: 320px;">
                “I like it because I like to travel far and still can connect with high speed.”.
                </p>
            </div>
        </div>`,
    `<div class="flex-rev-conteiner">
            <div class="flex-rew-head-conteiner">
                <div class="flex-row-rew">
                    <img src="./img/Ellipse 175.png" alt="Ellipse 175.png">
                        <div>
                            <p class="rew-h1"><b>Kim Young Jou</b></p>
                            <p class="small-text-head" style="font-size: 14px; margin-top: 0px; margin-left: 10px;">Seoul, South Korea</p>
                        </div>
                </div>
            
                <div class="flex-row-rew">
                    <p>4.5</p>
                    <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14.1891 6.41802L10.2219 5.84146L8.44844 2.24615C8.4 2.14771 8.32031 2.06802 8.22187 2.01959C7.975 1.89771 7.675 1.99927 7.55156 2.24615L5.77812 5.84146L1.81094 6.41802C1.70156 6.43365 1.60156 6.48521 1.525 6.56334C1.43244 6.65847 1.38143 6.78646 1.38319 6.91918C1.38495 7.0519 1.43933 7.1785 1.53437 7.27115L4.40469 10.0696L3.72656 14.0211C3.71066 14.1131 3.72083 14.2076 3.75592 14.294C3.79102 14.3805 3.84963 14.4554 3.92511 14.5102C4.00059 14.565 4.08992 14.5976 4.18297 14.6042C4.27602 14.6108 4.36907 14.5913 4.45156 14.5477L8 12.6821L11.5484 14.5477C11.6453 14.5993 11.7578 14.6165 11.8656 14.5977C12.1375 14.5508 12.3203 14.293 12.2734 14.0211L11.5953 10.0696L14.4656 7.27115C14.5437 7.19459 14.5953 7.09459 14.6109 6.98521C14.6531 6.71177 14.4625 6.45865 14.1891 6.41802Z" fill="#FEA250"/>
                    </svg>
                </div>
            </div>
            <div>
                <p class="" style="width: 320px;">
                “This is very unusual for my business that currently 
                requires a virtual private network that has high security.”.
                </p>
            </div>
        </div>`];

let counterRew = 0;

const counterRewNext = () => {
    if (counterRew >= 2) {
        counterRew = 0;
    }else
    {
        counterRew++;
    }
}

const counterRewPrew = () => {
    if (counterRew <= 0) {
        counterRew = 2;
    }else 
    {
        counterRew--;
    }
}

btnNext.onclick = function () {
    const delRew = rewElement.firstElementChild;
    
    if (delRew) {
        delRew.remove();
    }
    rewElement.insertAdjacentHTML('beforeend', arrOfRev[counterRew]);
    counterRewNext();
}

btnPrew.onclick = function () {
    const delRew = rewElement.lastElementChild;

    if (delRew) {
        delRew.remove();
    }
    counterRewPrew();
    rewElement.insertAdjacentHTML('afterbegin', arrOfRev[counterRew])
}

const modalRegister = document.querySelector(".modal-bg");
const btnRegister = document.getElementById("btn-open-reg");
const btnCloseRegister = document.getElementById("close-modal-reg");


btnRegister.onclick = function() {
    modalRegister.style.display = "flex";
}

btnCloseRegister.onclick = function() {
    modalRegister.style.display = "none";
    planActiv.style.display = "none";
}

const btnGoPlan = document.getElementById("go-to-plan");
const modalPlan = document.querySelector(".modal-change-plan");

const planFreeElem = document.getElementById("plan-activ-free");
const planStandartElem = document.getElementById("plan-activ-standard");
const planUltimateElem = document.getElementById("plan-activ-ultimate"); 

const planActiv = document.querySelector(".modal-end");
const btnCloseModal = document.getElementById("close-modal"); 

btnGoPlan.onclick = function() {
    modalRegister.style.display = "none";
    modalPlan.style.display = "flex";
}

planFreeElem.onclick = function() {
    modalPlan.style.display = "none";
    planActiv.style.display = "flex";
    const divChild = planActiv.firstElementChild;
    divChild.lastElementChild.textContent = 'Your Free YtreVPN subscription has been activated.';
}

planStandartElem.onclick = function() {
    modalPlan.style.display = "none";
    planActiv.style.display = "flex";
    const divChild = planActiv.firstElementChild;
    divChild.lastElementChild.textContent = 'Your Standart YtreVPN subscription has been activated.';
}

planUltimateElem.onclick = function() {
    modalPlan.style.display = "none";
    planActiv.style.display = "flex";
    const divChild = planActiv.firstElementChild;
    divChild.lastElementChild.textContent = 'Your Ultimate YtreVPN subscription has been activated.';
}

btnCloseModal.onclick = function() {
    planActiv.style.display = "none";
}

const registerLogin = document.getElementById("btn-open-login");

registerLogin.onclick = function() {
    modalPlan.style.display = "flex";
}

const openRegister = () => {
    modalRegister.style.display = "flex";
}

const openPlanRegister1 = document.querySelector(".opne-reg1");
const openPlanRegister2 = document.querySelector(".opne-reg2");
const openPlanRegister3 = document.querySelector(".opne-reg3");


openPlanRegister1.onclick = openRegister;
openPlanRegister2.onclick = openRegister;
openPlanRegister3.onclick = openRegister;

const img1Elem = document.querySelector("#img-1-move");
const fatherHead = document.querySelector(".flex-head-row");

const changeWindow = () => {
    if (window.innerWidth <= 920) {
        fatherHead.prepend(img1Elem);
    }
    else{
        fatherHead.append(img1Elem);
    }
}


changeWindow();

window.addEventListener("resize", changeWindow);