import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const form = document.querySelector('.formSnackbar');
const btn = document.querySelector('.snackbarBtn');

form.addEventListener('submit', e => {
  e.preventDefault();
  btn.disabled = true;
  const { delay, state } = e.target.elements;
  const delayValue = Number(delay.value);
  const shouldResolve = state.value === 'fulfilled';

  function createPromise({ delay, shouldResolve }) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (shouldResolve) {
          resolve({ delay });
        } else {
          reject({ delay });
        }
      }, delay);
    });
  }

  createPromise({ delay: delayValue, shouldResolve })
    .then(({ delay }) => {
      iziToast.success({
        message: `✅ Fulfilled promise in ${delay}ms`,
        position: 'bottomRight',
        timeout: 3000, // düzeltildi
      });
    })
    .catch(({ delay }) => {
      iziToast.error({
        message: `❌ Rejected promise in ${delay}ms`,
        position: 'bottomRight',
        timeout: 3000, // düzeltildi
      });
    })
    .finally(() => {
      btn.disabled = false;
      form.reset();
    });
});
