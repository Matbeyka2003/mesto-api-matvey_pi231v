import '../../pages/index.css';
import {
  getUserInfo,
  getCardList,
  setUserInfo,
  updateAvatar,
  addCard,
  deleteCard,
  changeLikeCardStatus,
} from './components/api.js';
import { createCard, updateLikeState } from './components/card.js';
import {
  openModalWindow,
  closeModalWindow,
  setCloseModalWindowEventListeners,
} from './components/modal.js';
import { enableValidation, clearValidation } from './components/validation.js';

const validationSettings = {
  formSelector: '.popup__form',
  inputSelector: '.popup__input',
  submitButtonSelector: '.popup__button',
  inactiveButtonClass: 'popup__button_disabled',
  inputErrorClass: 'popup__input_type_error',
  errorClass: 'popup__error_visible',
};

// DOM узлы
const placesList = document.querySelector('.places__list');
const logo = document.querySelector('.header__logo');

const profileTitle = document.querySelector('.profile__title');
const profileDescription = document.querySelector('.profile__description');
const profileAvatar = document.querySelector('.profile__image');
const profileEditButton = document.querySelector('.profile__edit-button');
const profileAddButton = document.querySelector('.profile__add-button');

const profileModal = document.querySelector('.popup_type_edit');
const profileForm = profileModal.querySelector('.popup__form');
const profileNameInput = profileForm.querySelector('.popup__input_type_name');
const profileDescriptionInput = profileForm.querySelector('.popup__input_type_description');

const cardModal = document.querySelector('.popup_type_new-card');
const cardForm = cardModal.querySelector('.popup__form');
const cardNameInput = cardForm.querySelector('.popup__input_type_card-name');
const cardLinkInput = cardForm.querySelector('.popup__input_type_url');

const avatarModal = document.querySelector('.popup_type_edit-avatar');
const avatarForm = avatarModal.querySelector('.popup__form');
const avatarInput = avatarForm.querySelector('.popup__input_type_avatar');

const imageModal = document.querySelector('.popup_type_image');
const imageElement = imageModal.querySelector('.popup__image');
const imageCaption = imageModal.querySelector('.popup__caption');

const infoModal = document.querySelector('.popup_type_info');
const infoList = infoModal.querySelector('.popup__info');

let currentUserId = null;

const renderLoading = (form, isLoading, loadingText, defaultText) => {
  const submitButton = form.querySelector(validationSettings.submitButtonSelector);
  submitButton.textContent = isLoading ? loadingText : defaultText;
};

const renderProfile = ({ name, about, avatar }) => {
  profileTitle.textContent = name;
  profileDescription.textContent = about;
  profileAvatar.style.backgroundImage = `url('${avatar}')`;
};

const handlePreviewPicture = ({ name, link }) => {
  imageElement.src = link;
  imageElement.alt = name;
  imageCaption.textContent = name;
  openModalWindow(imageModal);
};

const handleLikeCard = (cardElement, cardId) => {
  const likeButton = cardElement.querySelector('.card__like-button');
  const isLiked = likeButton.classList.contains('card__like-button_is-active');
  changeLikeCardStatus(cardId, isLiked)
    .then((cardData) => {
      updateLikeState(cardElement, cardData, currentUserId);
    })
    .catch((err) => console.log(err));
};

const handleDeleteCard = (cardElement, cardId) => {
  deleteCard(cardId)
    .then(() => {
      cardElement.remove();
    })
    .catch((err) => console.log(err));
};

const cardHandlers = {
  onPreviewPicture: handlePreviewPicture,
  onLikeCard: handleLikeCard,
  onDeleteCard: handleDeleteCard,
};

const formatDate = (date) =>
  date.toLocaleDateString('ru-RU', { year: 'numeric', month: 'long', day: 'numeric' });

const createInfoItem = (term, value) => {
  const item = document.createElement('li');
  item.classList.add('popup__info-item');
  const termElement = document.createElement('span');
  termElement.classList.add('popup__info-term');
  termElement.textContent = term;
  const valueElement = document.createElement('span');
  valueElement.textContent = value;
  item.append(termElement, valueElement);
  return item;
};

const handleLogoClick = () => {
  getCardList()
    .then((cards) => {
      infoList.textContent = '';
      const totalLikes = cards.reduce((sum, card) => sum + card.likes.length, 0);
      const authorIds = new Set(cards.map((card) => card.owner._id));
      const mostLiked = cards.reduce(
        (best, card) => (best === null || card.likes.length > best.likes.length ? card : best),
        null
      );
      const dates = cards.map((card) => new Date(card.createdAt));

      infoList.append(
        createInfoItem('Всего карточек:', cards.length),
        createInfoItem('Всего лайков:', totalLikes),
        createInfoItem('Авторов:', authorIds.size)
      );
      if (mostLiked) {
        infoList.append(
          createInfoItem('Самая популярная:', mostLiked.name),
          createInfoItem('Первая карточка:', formatDate(new Date(Math.min(...dates)))),
          createInfoItem('Последняя карточка:', formatDate(new Date(Math.max(...dates))))
        );
      }
      openModalWindow(infoModal);
    })
    .catch((err) => console.log(err));
};

const handleProfileFormSubmit = (evt) => {
  evt.preventDefault();
  renderLoading(profileForm, true, 'Сохранение...', 'Сохранить');
  setUserInfo({ name: profileNameInput.value, about: profileDescriptionInput.value })
    .then((userData) => {
      renderProfile(userData);
      closeModalWindow(profileModal);
    })
    .catch((err) => console.log(err))
    .finally(() => renderLoading(profileForm, false, 'Сохранение...', 'Сохранить'));
};

const handleCardFormSubmit = (evt) => {
  evt.preventDefault();
  renderLoading(cardForm, true, 'Создание...', 'Создать');
  addCard({ name: cardNameInput.value, link: cardLinkInput.value })
    .then((cardData) => {
      placesList.prepend(createCard(cardData, currentUserId, cardHandlers));
      cardForm.reset();
      closeModalWindow(cardModal);
    })
    .catch((err) => console.log(err))
    .finally(() => renderLoading(cardForm, false, 'Создание...', 'Создать'));
};

const handleAvatarFormSubmit = (evt) => {
  evt.preventDefault();
  renderLoading(avatarForm, true, 'Сохранение...', 'Сохранить');
  updateAvatar({ avatar: avatarInput.value })
    .then((userData) => {
      renderProfile(userData);
      avatarForm.reset();
      closeModalWindow(avatarModal);
    })
    .catch((err) => console.log(err))
    .finally(() => renderLoading(avatarForm, false, 'Сохранение...', 'Сохранить'));
};

profileEditButton.addEventListener('click', () => {
  profileNameInput.value = profileTitle.textContent;
  profileDescriptionInput.value = profileDescription.textContent;
  clearValidation(profileForm, validationSettings);
  openModalWindow(profileModal);
});

profileAddButton.addEventListener('click', () => {
  cardForm.reset();
  clearValidation(cardForm, validationSettings);
  openModalWindow(cardModal);
});

profileAvatar.addEventListener('click', () => {
  avatarForm.reset();
  clearValidation(avatarForm, validationSettings);
  openModalWindow(avatarModal);
});

logo.addEventListener('click', handleLogoClick);

profileForm.addEventListener('submit', handleProfileFormSubmit);
cardForm.addEventListener('submit', handleCardFormSubmit);
avatarForm.addEventListener('submit', handleAvatarFormSubmit);

[profileModal, cardModal, avatarModal, imageModal, infoModal].forEach(
  setCloseModalWindowEventListeners
);

enableValidation(validationSettings);

Promise.all([getUserInfo(), getCardList()])
  .then(([userData, cards]) => {
    currentUserId = userData._id;
    renderProfile(userData);
    cards.forEach((cardData) => {
      placesList.append(createCard(cardData, currentUserId, cardHandlers));
    });
  })
  .catch((err) => console.log(err));
