/* Contact page: live character count for the enquiry message. */
document.addEventListener("cepheus:ready", () => {
  const form=document.querySelector("[data-contact-form]");
  const textarea=form?.querySelector('textarea[name="query"]');
  if(!textarea)return;
  const counter=document.createElement("small");
  counter.className="text-muted d-block mt-1";
  counter.setAttribute("aria-live","polite");
  textarea.insertAdjacentElement("afterend",counter);
  const update=()=>counter.textContent=`${textarea.value.length} characters`;
  textarea.addEventListener("input",update);
  update();
});
