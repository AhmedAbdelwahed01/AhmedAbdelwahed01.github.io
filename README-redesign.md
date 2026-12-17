# Portfolio redesign (Dec 2026)

Copy everything in this folder into the root of the AhmedAbdelwahed01.github.io repo, on a new branch:

    git checkout -b redesign
    (copy index.html, experience.html, assets/, media/ into the repo root, replacing index.html)
    git rm BPR.mp4 BPR_Tools.mp4 CV1.mp4 SD_cridets.mp4 flying_nav_demo.gif *.jpg   # old media, now in media/
    git add -A && git commit -m "Redesign: Taa Games, experience timeline, lighter media"
    git push -u origin redesign

Merge into main when you are happy; GitHub Pages republishes in about a minute. The URL stays the same.

## Analytics
In assets/site.js, paste the Cloudflare Web Analytics token into CF_TOKEN.
Tracked links: send https://ahmedabdelwahed01.github.io/?ref=companyname
In Cloudflare › Web Analytics, the Paths list then shows a view of /via/companyname.
