// Blog articles. To add one, add an object to POSTS and run node build.mjs. Newest first.
const a=(u,s)=>`<a href="${u}"${/^http/.test(u)?' rel="noopener"':''}>${s}</a>`;
const ul=x=>`<ul class="dots">${x.map(i=>`<li>${i}</li>`).join('')}</ul>`;
const S={
 tf:a('https://www.tubefilter.com/2025/06/18/youtube-shorts-200-billion-daily-views-google-veo-3-ai-neal-mohan/','Tubefilter'),
 vyro:a('https://www.tubefilter.com/2025/10/14/mrbeast-vyro-clipping-platform-viewstats-expansion/','Tubefilter'),
 npr:a('https://www.npr.org/2026/05/12/nx-s1-5794670/influencers-creators-video-clips','NPR'),
 digi:a('https://digiday.com/media/the-clipping-economy-is-changing-as-platforms-crack-down-and-creators-seek-control/','Digiday'),
 dr:a('https://datareportal.com/reports/digital-2027-nepal','DataReportal'),
 air:a('https://air.io/en/audience-growth/do-youtube-shorts-help-your-long-form-videos-grow-data-from-18000-channels','AIR Media-Tech')};
const D='2026-12-24';
export const POSTS=[
{file:'why-creators-need-clipping.html',date:D,pic:'podcast',for:'creator',title:'Why creators need clipping: 6 real benefits',
 desc:'Why clipping matters for YouTubers, podcasters and film-makers in Nepal: six benefits, what it costs, and when clipping is not worth it.',
 h1:'Why creators need clipping',lead:'You already made the long video. Clipping gives its best moments more chances to be seen.',
 parts:[
 ['The short answer',`<p>Clipping turns one long video into many short ones. Each short clip can reach people who would never open a 40-minute video from a channel they do not know. If you publish podcasts, serials, interviews or long YouTube videos, clips are a way to introduce yourself.</p>`],
 ['1. You reach people outside your own followers',`<p>Most of your posts start with the people who already follow you. When several clippers post your best moments on their own accounts, each account has its own viewers. That gives your work more starting points than one page can.</p><p>There is a large audience to reach. ${S.dr} counted 15 million social media user identities in Nepal in October 2026, about half the population.</p>`],
 ['2. One video keeps working for longer',`<p>A long video often gets most of its attention in its first days. A one-hour podcast can hold many separate moments: a strong opinion, a funny answer, a useful tip. Each can be posted on a different day, so the same recording stays useful for weeks.</p>`],
 ['3. You get your time back',`<p>Finding moments, cutting them, adding captions and posting takes hours. Clippers do that work, and you keep making the videos only you can make.</p>`],
 ['4. You learn what people care about',`<p>When twenty clips go out, some do better than others. Look at the ones people finish, share and comment on. They tell you which topics, guests and openings to use in your next long video.</p>`],
 ['5. You can pay for views, not only for hours',`<p>An editor’s salary is the same whether a clip is seen or not. With pay-per-view clipping, you set a rate and a monthly limit. At NPR 70 per 1K views, 1M checked views cost about NPR 88,500 in total with Clippermandu, including our fee. ${a('pricing.html#calculator','Work out your own cost')}.</p>`],
 ['6. New viewers can find the full video',`<p>A good clip makes someone want the rest. That only works if they can find it, so every clip should name or link to the full video.</p>`],
 ['Does clipping always work?',`<p>No. ${S.air} studied 18,000 YouTube channels and found that in many subjects, channels mixing Shorts with long videos had more subscribers than channels posting only long videos. In gaming, science and large entertainment channels, it was the other way round. The study shows a link, not proof that Shorts caused the difference.</p><p>Clipping is probably not for you yet if:</p>${ul(['You do not own the video or have permission to share it','Your long videos are few, or have no clear moments that stand alone','You need guaranteed views or sales, which nobody can honestly promise'])}`],
 ['How to start',`${ul(['Pick three long videos you own','Write down what clippers must not use','Decide your rate and the most you will spend in a month','Check the first drafts yourself, so the style feels like you'])}<p>${a('creators.html','See how Clippermandu works for creators')}, or ${a('join-creator.html','start your free month')}.</p>`]]},
{file:'why-clipping-is-popular.html',date:D,pic:'crowd',for:'both',title:'Why is clipping so popular? The trend explained',
 desc:'Why video clipping is trending: short video habits, pay-per-view work and big names like MrBeast. Plus what is changing and what it means for Nepal.',
 h1:'Why is clipping so popular?',lead:'Clips of podcasts, streams and shows are all over your feed. Here is what is behind them.',
 parts:[
 ['The short answer',`<p>Clipping is popular because it suits everyone involved. Viewers get the best part quickly, creators reach more people, and clippers can earn from editing without filming anything themselves.</p>`],
 ['People watch a huge amount of short video',`<p>YouTube said in 2025 that Shorts averaged 200 billion views a day, as reported by ${S.tf}. YouTube counts a view as soon as a Short starts playing, so that is not 200 billion full watches. It still shows where a great deal of attention goes.</p>`],
 ['Short video feeds help unknown accounts',`<p>On TikTok, Reels and Shorts, people mostly swipe through videos chosen for them, not only videos from accounts they follow. A clip from a small account can travel if viewers keep watching. That is why many clippers posting separately can work better than one big page.</p>`],
 ['Fans turned it into paid work',`<p>Clipping began with fans sharing favourite moments. ${S.digi} now describes it as a billion-dollar distribution business. ${S.npr} has reported on marketplaces that pay freelance clippers by the view.</p>`],
 ['Big creators joined in',`<p>In October 2025 MrBeast launched Vyro, a platform that pays people for clips that follow a creator’s or brand’s brief, ${S.vyro} reported. When the best-known YouTuber in the world builds a clipping platform, other creators notice.</p>`],
 ['It is easy to begin',`<p>A clipper needs a phone or computer, an editing app and a good eye for a moment. Getting good at it takes practice, but the starting cost is low. ${a('clipping-tips.html','Read our tips for making a good clip')}.</p>`],
 ['What is changing now',`<p>The easy days of copying and reposting are ending. ${S.digi} reports that TikTok and YouTube are acting against unoriginal, mass-reposted videos, and that Instagram has given eligible creators a tool to find copies of their work.</p><p>So the clips that last will be the ones made with permission, labelled as paid, and improved with a hook, captions or commentary.</p>`],
 ['What this means for Nepal',`<p>Nepal had 15 million social media user identities in October 2026, according to ${S.dr}. Nepali podcasts, teleserials, music and films already have the long videos. What is often missing is people to cut and post them, with clear rules and fair pay. That is the gap Clippermandu is built for.</p><p>New to this? Start with ${a('clipping-in-nepal.html','our guide to clipping in Nepal')}.</p>`]]},
{file:'how-video-clipping-works.html',date:D,pic:'edit',for:'both',title:'How video clipping works, step by step',
 desc:'What video clipping does, step by step: from one long video to approved clips, checked views and payment, with an example in NPR.',
 h1:'How video clipping works',lead:'Follow one long video from upload to payment.',
 parts:[
 ['What clipping does',`<p>Clipping finds the strongest moments in a long video and turns each one into a short vertical video that makes sense on its own. It is different from a trailer, which advertises the whole video. A clip should be worth watching even if you never see the rest.</p>`],
 ['Step 1: The creator shares a long video',`<p>The creator chooses videos they own or may share. They set a rate per 1K views, a monthly limit and any scenes that must not be used.</p>`],
 ['Step 2: A clipper finds the moment',`<p>The clipper watches the video and looks for a part with a clear start and end: a surprise, a joke, a strong answer or a useful tip.</p>`],
 ['Step 3: The clip is edited for a phone',`${ul(['Cut to a vertical shape, with the speaker in view','Open with the most interesting line','Add captions, because many people watch without sound','Add something new, such as a hook, context or a reaction'])}`],
 ['Step 4: A person checks the draft',`<p>At Clippermandu, our team checks each draft before it is posted. We look at whether it follows the creator’s rules and keeps the meaning of what was said.</p>`],
 ['Step 5: The clipper posts it',`<p>The clip goes on the clipper’s own TikTok, Instagram, Facebook or YouTube account, with a paid-partnership label or clear disclosure and a mention of the full video.</p>`],
 ['Step 6: Views are checked, then paid',`<p>We check views on day 7 and day 14. Bots, bought views and paid ads are not counted. ${a('views.html','See how we check views')}.</p><p>For example, a clip with 100K checked views at NPR 70 per 1K earns the clipper NPR 7,000 before tax. The creator pays the clipper directly. Many clips get only a few thousand views, so this is an example, not a promise.</p>`],
 ['Which videos work best?',`${ul(['Podcasts and interviews with clear questions and answers','Teleserials and comedy with short, complete scenes','Cooking, travel and how-to videos with a visible result','Live music, when the rights to the song are clear'])}<p>Ready to try it? ${a('join-creator.html','Sign up as a creator')} or ${a('join-clipper.html','as a clipper')}.</p>`]]},
{file:'clipping-tips.html',date:D,pic:'phone',for:'clipper',title:'How to make a good clip: 8 tips for new clippers',
 desc:'Eight practical tips for new clippers in Nepal: finding the moment, writing a hook, captions, sound, permission and learning from your views.',
 h1:'How to make a good clip',lead:'Eight habits that help a new clipper get approved and get watched.',
 parts:[
 ['1. Choose a moment that stands alone',`<p>Ask yourself: would a stranger understand this without the full video? If you need a long explanation, pick another moment.</p>`],
 ['2. Start with the strongest line',`<p>People decide in a moment whether to keep watching. Cut greetings, logos and slow openings. Begin with the question, the surprise or the result.</p>`],
 ['3. Keep the meaning honest',`<p>Never cut an answer so that it says something the speaker did not mean. It is unfair to them, and it will not be approved on Clippermandu.</p>`],
 ['4. Write captions that are easy to read',`${ul(['Use large text with strong contrast','Show a few words at a time','Keep text away from the top and bottom, where app buttons sit','Check the spelling of names'])}`],
 ['5. Fix the sound first',`<p>Viewers forgive an average picture more easily than speech they cannot hear. Keep voices clear and any music low, and use only music you are allowed to use.</p>`],
 ['6. Add something of your own',`<p>A copied piece of video is not enough. Add a hook, context, a comment or a reaction. Platforms are acting against unoriginal reposts, ${S.digi} reports, so this protects your account too.</p>`],
 ['7. Get permission and label paid clips',`<p>Clip only videos the owner has agreed to share. If you are paid for a clip, say so with the platform’s paid-partnership label or clear words. Our ${a('clipper-rules.html','clipper rules')} explain what we expect.</p>`],
 ['8. Learn from every ten clips',`<p>One clip tells you little. After ten, compare them. Which opening kept people watching? Which topic was shared? Make more of that, and drop what did not work.</p>`],
 ['Start practising today',`<p>Take one long video you have permission to use and make three different clips from it. Then ${a('join-clipper.html','sign up as a clipper')} and share your best one as a sample. You can also ${a('clippers.html','see how clippers earn')}.</p>`]]}];
export const BLOG={file:'blog.html',title:'Clipping blog for creators and clippers in Nepal',desc:'Simple guides about video clipping: why creators use it, why it is popular, how it works and how to make better clips in Nepal.'};
const day=d=>new Date(d+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
export function blog({btn,intro,img,B}){
 const list=(skip,n=9,c='')=>`<ul class="posts ${c}">${POSTS.filter(p=>p.file!==skip).slice(0,n).map(p=>`<li><div class="shot">${img(p.pic,800,500,'',c)}</div><h3><a href="${p.file}">${p.title}</a></h3><p>${p.desc}</p></li>`).join('')}</ul>`;
 const cta={creator:btn('join-creator.html','Start your free month'),clipper:btn('join-clipper.html','Become a clipper'),both:btn('join-creator.html','Hire clippers')+btn('join-clipper.html','Become a clipper','line')};
 return {list,
 index:intro('The clipping blog','Simple, honest guides to video clipping for creators and clippers in Nepal.')+`<section class="band"><div class="in"><h2 class="skip">Articles</h2>${list('',99,'pair')}<p style="margin-top:44px">You can also read <a href="clipping-in-nepal.html"><b>our full guide to clipping in Nepal</b></a>.</p></div></section>`,
 post:p=>intro(p.h1,p.lead,cta[p.for])+`<section class="band"><div class="in"><p class="note byline"><a href="blog.html">Blog</a><span>By the ${B} team</span><time datetime="${p.date}">${day(p.date)}</time></p><div class="shot posthero">${img(p.pic,1600,800,'',true)}</div><div class="legal"><nav aria-label="On this page"><ul>${p.parts.map(([h],i)=>`<li><a href="#s${i}">${h}</a></li>`).join('')}</ul></nav><article class="prose">${p.parts.map(([h,b],i)=>`<section id="s${i}"><h2>${h}</h2>${b}</section>`).join('')}</article></div></div></section><section class="band soft"><div class="in"><div class="head"><h2>Keep reading</h2></div>${list(p.file,3)}</div></section>`};
}
