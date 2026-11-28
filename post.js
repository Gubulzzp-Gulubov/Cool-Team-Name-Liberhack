const publishBtn = document.getElementById('publishBtn');
const postTitleInput = document.getElementById('postTitle');
const postDescInput = document.getElementById('postDesc');
const postImageInput = document.getElementById('postImage');
const imagePreviewContainer = document.getElementById('imagePreviewContainer');
const imagePreview = document.getElementById('imagePreview');
const removeImgBtn = document.getElementById('removeImgBtn');
const feed = document.getElementById('feed');

let selectedImageData = null;

// 1. Handle Photo Selection & Live Preview
postImageInput.addEventListener('change', function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      selectedImageData = e.target.result;
      imagePreview.src = selectedImageData;
      imagePreviewContainer.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
  }
});

// 2. Remove Selected Photo Before Publishing
removeImgBtn.addEventListener('click', function () {
  selectedImageData = null;
  postImageInput.value = '';
  imagePreview.src = '';
  imagePreviewContainer.classList.add('hidden');
});

// 3. Publish Post to Feed
publishBtn.addEventListener('click', function () {
  const title = postTitleInput.value.trim();
  const desc = postDescInput.value.trim();

  if (!title || !desc) {
    alert('Please fill in both the title and description!');
    return;
  }

  // Create card container
  const postCard = document.createElement('div');
  postCard.className = 'post-card';

  // Add title
  const postHeading = document.createElement('h4');
  postHeading.textContent = title;
  postCard.appendChild(postHeading);

  // Add description
  const postParagraph = document.createElement('p');
  postParagraph.textContent = desc;
  postCard.appendChild(postParagraph);

  // Add photo if one was uploaded
  if (selectedImageData) {
    const postImg = document.createElement('img');
    postImg.src = selectedImageData;
    postImg.alt = title;
    postCard.appendChild(postImg);
  }

  // Add newest post to top of feed
  feed.prepend(postCard);

  // Reset form and preview
  postTitleInput.value = '';
  postDescInput.value = '';
  removeImgBtn.click();
});
