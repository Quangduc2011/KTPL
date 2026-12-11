import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRESENTATION_SLIDES,
  clampSlideIndex,
  findSlideIndexById,
  formatSlideCounter,
  getNextSlideIndex,
  getPrevSlideIndex,
  resolveSlideKeyAction,
} from './slideDeck';

test('presentation deck places 4 entrepreneurship slides after AI highlights and before Quiz/Cinema', () => {
  assert.equal(PRESENTATION_SLIDES.length, 15);
  assert.equal(findSlideIndexById(PRESENTATION_SLIDES, 'boi-canh'), 2);
  assert.equal(findSlideIndexById(PRESENTATION_SLIDES, 'diem-nhan-ai'), 6);
  assert.equal(findSlideIndexById(PRESENTATION_SLIDES, 'tinh-kha-thi'), 7);
  assert.equal(findSlideIndexById(PRESENTATION_SLIDES, 'shark-tank'), 8);
  assert.equal(findSlideIndexById(PRESENTATION_SLIDES, 'phap-ly'), 9);
  assert.equal(findSlideIndexById(PRESENTATION_SLIDES, 'tam-nhin'), 10);
  assert.equal(findSlideIndexById(PRESENTATION_SLIDES, 'trac-nghiem'), 11);
  assert.equal(findSlideIndexById(PRESENTATION_SLIDES, 'phong-chieu'), 12);
  assert.equal(findSlideIndexById(PRESENTATION_SLIDES, 'thanh-vien'), 13);
  assert.equal(findSlideIndexById(PRESENTATION_SLIDES, 'ket-thuc'), 14);
});

test('slide navigation clamps at boundaries and never overflows', () => {
  assert.equal(clampSlideIndex(-5, 15), 0);
  assert.equal(clampSlideIndex(99, 15), 14);
  assert.equal(getPrevSlideIndex(0, 15), 0);
  assert.equal(getNextSlideIndex(14, 15), 14);
  assert.equal(getNextSlideIndex(7, 15), 8);
  assert.equal(getPrevSlideIndex(7, 15), 6);
});

test('formatSlideCounter zero-pads current and total counts', () => {
  assert.equal(formatSlideCounter(0, 15), '01 / 15');
  assert.equal(formatSlideCounter(8, 15), '09 / 15');
  assert.equal(formatSlideCounter(14, 15), '15 / 15');
});

test('resolveSlideKeyAction ignores Space/Enter/Arrows when interactive element is focused', () => {
  assert.equal(
    resolveSlideKeyAction({ key: 'ArrowRight', isInteractiveTarget: false }),
    'next'
  );
  assert.equal(
    resolveSlideKeyAction({ key: 'ArrowLeft', isInteractiveTarget: false }),
    'prev'
  );
  assert.equal(resolveSlideKeyAction({ key: ' ', isInteractiveTarget: false }), 'next');
  assert.equal(resolveSlideKeyAction({ key: 'Enter', isInteractiveTarget: false }), 'next');
  assert.equal(resolveSlideKeyAction({ key: 'Home', isInteractiveTarget: false }), 'first');
  assert.equal(resolveSlideKeyAction({ key: 'End', isInteractiveTarget: false }), 'last');

  assert.equal(resolveSlideKeyAction({ key: ' ', isInteractiveTarget: true }), 'none');
  assert.equal(resolveSlideKeyAction({ key: 'Enter', isInteractiveTarget: true }), 'none');
  assert.equal(resolveSlideKeyAction({ key: 'ArrowRight', isInteractiveTarget: true }), 'none');
});
