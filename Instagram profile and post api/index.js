const inp = document.getElementById("inp");
const btn = document.getElementById("btn");
const profile = document.getElementById("profile");
const postsDiv = document.getElementById("posts");
const loading = document.getElementById("loading");

btn.addEventListener("click", () => {
  profile.innerHTML = "";
  postsDiv.innerHTML = "";
  instaProfile();
  instapost();
});

async function instaProfile() {
  const url = "https://instagram120.p.rapidapi.com/api/instagram/profile";
  loading.style.display = "block";

  const options = {
    method: "POST",
    headers: {
      "x-rapidapi-key": "e80857f8fcmshf2ff27b257527fep136146jsn18edd3be3a74",
      "x-rapidapi-host": "instagram120.p.rapidapi.com",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username: inp.value.trim() }),
  };

  const response = await fetch(url, options);
  const result = await response.json();

  const imgUrl = result.result.profile_pic_url;
  const proxyImg =
    "https://images.weserv.nl/?url=" + encodeURIComponent(imgUrl);

  profile.innerHTML = `
    <div class="flex gap-6 items-center">
      <img src="${proxyImg}" class="rounded-full h-32 w-32" />
      <div>
        <h1 class="text-xl font-bold text-blue-500">
          ${result.result.full_name}
        </h1>
        <div class="flex gap-4 mt-2">
          <p>Posts <b>${
            result.result.edge_owner_to_timeline_media.count
          }</b></p>
          <p>Followers <b>${result.result.edge_followed_by.count}</b></p>
          <p>Following <b>${result.result.edge_follow.count}</b></p>
        </div>
        <p class="mt-2">${result.result.biography || ""}</p>
      </div>
    </div>
  `;
}

async function instapost() {
  const url = "https://instagram120.p.rapidapi.com/api/instagram/posts";

  const options = {
    method: "POST",
    headers: {
      "x-rapidapi-key": "e80857f8fcmshf2ff27b257527fep136146jsn18edd3be3a74",
      "x-rapidapi-host": "instagram120.p.rapidapi.com",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username: inp.value.trim() }),
  };

  const res = await fetch(url, options);
  const reslt = await res.json();

  if (reslt.result?.edges) {
    let html = `<div class="grid grid-cols-6 gap-3 pb-12 ">`;

    reslt.result.edges.forEach((item) => {
      const img =
        "https://images.weserv.nl/?url=" +
        encodeURIComponent(item.node.image_versions2.candidates[0].url);

      html += `<a href="${img}" target="_blank"
                ><img src="${img}" class="rounded object-cover cursor-pointer h-72 w-64" /></a>`;
    });

    html += `</div>`;
    postsDiv.innerHTML = html;
    loading.style.display = "none";
  }
}
