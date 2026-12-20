const cardTemplate = document.querySelector('#card-template').content;

const getTemplate = () => {
  return cardTemplate.querySelector('.card').cloneNode(true);
};

export const isCardLiked = (cardData, userId) => {
  return cardData.likes.some((user) => user._id === userId);
};

export const updateLikeState = (cardElement, cardData, userId) => {
  const likeButton = cardElement.querySelector('.card__like-button');
  const likeCount = cardElement.querySelector('.card__like-count');
  likeButton.classList.toggle('card__like-button_is-active', isCardLiked(cardData, userId));
  likeCount.textContent = cardData.likes.length;
};

export const createCard = (cardData, userId, { onPreviewPicture, onLikeCard, onDeleteCard }) => {
  const cardElement = getTemplate();
  const likeButton = cardElement.querySelector('.card__like-button');
  const deleteButton = cardElement.querySelector('.card__delete-button');
  const cardImage = cardElement.querySelector('.card__image');

  cardImage.src = cardData.link;
  cardImage.alt = cardData.name;
  cardElement.querySelector('.card__title').textContent = cardData.name;
  updateLikeState(cardElement, cardData, userId);

  if (cardData.owner._id !== userId) {
    deleteButton.remove();
  } else {
    deleteButton.addEventListener('click', () => onDeleteCard(cardElement, cardData._id));
  }

  likeButton.addEventListener('click', () => onLikeCard(cardElement, cardData._id));
  cardImage.addEventListener('click', () => onPreviewPicture({ name: cardData.name, link: cardData.link }));

  return cardElement;
};
