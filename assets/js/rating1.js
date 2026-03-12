// 정렬 메뉴 토글 함수
function toggleSort(menuId) {
  const menus = document.querySelectorAll('.sort-menu');
  menus.forEach(menu => {
      if (menu.id === menuId) {
          menu.classList.toggle('show');
      } else {
          menu.classList.remove('show');
      }
  });
}

// 메뉴 외부 클릭 시 닫기
document.addEventListener('click', (e) => {
  const sortContainers = document.querySelectorAll('.sort-container');
  let isClickInside = false;
  
  sortContainers.forEach(container => {
      if (container.contains(e.target)) {
          isClickInside = true;
      }
  });

  if (!isClickInside) {
      document.querySelectorAll('.sort-menu').forEach(menu => {
          menu.classList.remove('show');
      });
  }
});

// 정렬 옵션 선택 처리
function initSortOptions() {
  // 상단 정렬
  document.querySelectorAll('input[name="topSortOption"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
          updateSortButton(e, 'top-sort');
      });
  });

  // 하단 정렬
  document.querySelectorAll('input[name="bottomSortOption"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
          updateSortButton(e, 'bottom-sort');
      });
  });
}

function updateSortButton(event, containerClass) {
  const container = document.querySelector(`.${containerClass}`);
  const button = container.querySelector('.sort-button');
  const selectedText = event.target.parentElement.textContent.trim();
  button.firstChild.textContent = selectedText + ' ';
  container.querySelector('.sort-menu').classList.remove('show');
}

// 초기화
document.addEventListener('DOMContentLoaded', initSortOptions);
