export function generateSkeleton(count, type = 'card') {
  let skeletons = '';
  for (let i = 0; i < count; i++) {
    if (type === 'row') {
       skeletons += `<div class="skeleton" style="width:100%; height: 60px; margin-bottom: 12px; border-radius: var(--radius-md);"></div>`;
    } else {
       skeletons += `<div class="skeleton" style="width:100%; height: 280px; border-radius: var(--radius-lg);"></div>`;
    }
  }
  return skeletons;
}
