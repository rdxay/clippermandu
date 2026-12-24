// Drafts written only from the business brief. Not legal advice: a lawyer must review them.
// When that is done, set "legalReviewed": true in config.json to remove the draft notice.
export function legal({B,intro,cfg,esc}){
const mail=cfg.email?`<a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a>`:'the details on our <a href="contact.html">contact page</a>';
const ask=`<p>Write to us using ${mail}.</p>`;
const note=cfg.legalReviewed?'':'<p class="draftnote"><b>Draft.</b> A lawyer has not reviewed this page yet. It may change before we launch.</p>';
const ul=a=>`<ul class="dots">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const doc=(h,p,parts)=>intro(h,p)+`<section class="band"><div class="in legal"><nav aria-label="On this page"><ul>${parts.map(([t],i)=>`<li><a href="#s${i}">${t}</a></li>`).join('')}</ul></nav><div class="prose">${note}${parts.map(([t,b],i)=>`<section id="s${i}"><h2>${t}</h2>${b}</section>`).join('')}</div></div></section>`;
return [
['privacy.html','Privacy policy','What we collect when you sign up, why we need it and how to have it removed.',doc('Privacy policy','What we collect, why we need it and how to have it removed.',[
['What we collect',`<p>When you fill in a form, we receive what you type:</p>${ul(['<b>Everyone:</b> your name, WhatsApp number and email','<b>Creators:</b> your channel or brand name, video link, content type, rate, monthly limit and any scenes clippers must not use','<b>Clippers:</b> your account link, the platforms you post on, a sample clip if you share one, and the creator you want to clip for'])}<p>We never ask for your social media password. This website does not take payments or ask for bank details.</p>`],
['Why we use it',ul(['To reply to you and set up your account','To check that an account or video belongs to you','To review clips, count views and look for fraud','To prepare statements for creators and clippers'])],
['Who sees it',`<p>Our team sees your details. A creator and a clipper who work together see what they need to agree clips and make payment. We do not sell your details.</p><p>Your form answers are stored in a private Google Sheet that only our team can open. We also use service providers to run the website. They handle data only to provide that service.</p>`],
['Other services on this website',`<p>Fonts load from Google Fonts and photos load from Unsplash. Those companies, and our website host, receive basic technical data such as your IP address when a page loads. We do not add advertising trackers.</p>`],
['View records',`<p>To check clips, we record public information about them: view counts, likes, comments, shares and the dates we checked. We may keep screenshots as proof.</p>`],
['How long we keep it',`<p>We keep your details while you work with us, and afterwards only as long as we need them for payment records, disputes or the law. If you sign up but do not join, you can ask us to delete your details.</p>`],
['Your choices',`<p>You can ask to see, correct or delete your details. Some payment records may have to be kept by law.</p>${ask}`]])],
['creator-terms.html','Creator terms','Fees, budgets, payment and video rights for creators.',doc('Creator terms',`The agreement between you and ${B} when you join as a creator.`,[
['What we do',`<p>We connect you with independent clippers. We review drafts, check views, look for fraud and prepare statements. We do not edit videos, and clippers are not our employees.</p>`],
['Our fee',ul(['NPR 15,000 a month. Your first month is free.','10% of clip spending on checked views above 500K in a month.','The free month covers only our fee. You pay clippers from the first month.'])],
['Your rate and budget',ul(['You set the rate. The minimum is NPR 50 per 1K checked views.','You set a monthly limit and can raise it at any time.','New approvals pause when 80% of the limit is used.','You never pay clippers more than your monthly limit. If views cost more, the limit is shared between clips by their checked views. No clip has its own limit.','Until your first statement is paid, your limit is NPR 10,000 of clips.'])],
['Paying clippers',ul(['You receive a statement every 14 days.','You pay each clipper directly within 5 days of the statement and add proof of payment.','If you owe a clipper less than NPR 500, you pay at month end.','If payment is more than 5 days late, we pause your account.',`${B} never holds clip money.`])],
['Which views count',`<p>We count a view when the clip was approved before posting, is still online, and the view happened in the first 14 days. We do not count bots, bought views, view exchanges or paid ads. <a href="views.html">See how we check views</a>.</p>`],
['Your videos',ul(['Share only videos you own or have permission to share.','List anything clippers must not use.','You allow approved clippers to edit and post clips from the videos you share, under your clip rules.','You can ask us to have a clip removed.'])],
['No guarantees',`<p>We do not promise views, subscribers, sales or income. No check catches every false view.</p>`],
['Questions',ask]])],
['clipper-rules.html','Clipper rules','What every clip needs, what is not allowed and how payment works.',doc('Clipper rules',`What you agree to when you clip through ${B}.`,[
['Every clip must',ul(['Be approved by our team before you post it','Add something new, such as a hook, commentary or reaction','Link to or mention the full video','Show a paid-partnership label or clear disclosure','Follow the creator’s clip rules and “do not use” list','Use only videos the creator has shared for clipping'])],
['Not allowed',ul(['Bots, bought views or view exchanges','Running paid ads on a clip to raise its views','Submitting the same link twice','Posting from an account that is not yours','Cutting a clip so it changes what someone meant'])],
['Drafts and scenes',ul(['When you claim a scene, it is yours for 7 days.','We answer each draft within 24 hours: approved, changes requested or rejected with a written reason.','You can appeal once for each rejection.'])],
['How views are counted',`<p>We check on day 7 and day 14. Views after day 14 do not count, and the clip must still be online. A clip with unusual activity goes under review before it reaches a statement.</p>`],
['Getting paid',ul(['You keep 100% of approved earnings, before tax. We take no commission.','The creator pays you directly within 5 days of each 14-day statement.','The minimum payment is NPR 500 per creator. Smaller balances are paid at month end.','If views cost more than the creator’s monthly limit, that limit is shared between clips by checked views.','You are responsible for your own tax.'])],
['Your accounts',`<p>You work independently and post on your own accounts. You confirm an account with a code. We never ask for your password.</p>`],
['No guarantees',`<p>Earnings are not guaranteed. Many clips get few views.</p>`],
['Questions',ask]])]];
}
