/* FILE: Druck/PDF-Logik für Verbraucherschutz-Verstoßbericht (Button "Als PDF speichern"). Siehe FILE-INDEX.txt */
/* Optional: show placeholder when image fails to load */
function installImageErrorPlaceholders() {
  document.querySelectorAll('.evidence-img').forEach(function (img) {
    img.addEventListener('error', function () {
      var cap = this.nextElementSibling;
      if (cap && cap.style) {
        cap.style.display = 'block';
        cap.classList.add('img-placeholder');
        if (!cap.textContent) {
          cap.textContent = 'Bild: ' + (this.getAttribute('src') || '');
        }
      }
    });
  });
}

/*
  Promote "extremely large" evidence images to dedicated full-page layouts.
  This improves readability for high-resolution exhibits in legal print output.
*/
function classifyOversizedEvidenceImages() {
  var promoted = 0;
  var figures = document.querySelectorAll('figure');

  figures.forEach(function (figure) {
    if (figure.classList.contains('evidence-landscape')) return;

    // Respect manually assigned full-page orientation from HTML templates.
    if (
      figure.classList.contains('image-fullpage-portrait') ||
      figure.classList.contains('image-fullpage-landscape')
    ) {
      return;
    }

    var img = figure.querySelector('img.evidence-img');
    if (!img) return;
    if (!img.complete || !img.naturalWidth || !img.naturalHeight) return;

    var width = img.naturalWidth;
    var height = img.naturalHeight;
    var area = width * height;
    var aspect = width / height;

    // Heuristic: classify only genuinely large source exhibits.
    var extremeSize =
      area >= 1800000 ||
      width >= 1800 ||
      height >= 1800;

    if (!extremeSize) return;

    figure.classList.add('image-fullpage-auto');
    if (aspect >= 1.12) {
      figure.classList.add('image-fullpage-landscape');
      figure.classList.remove('image-fullpage-portrait');
    } else {
      figure.classList.add('image-fullpage-portrait');
      figure.classList.remove('image-fullpage-landscape');
    }
    promoted += 1;
  });

  return promoted;
}

window.classifyOversizedEvidenceImages = classifyOversizedEvidenceImages;

function getA4TargetPixels(isLandscape) {
  // A4 at 300 DPI
  var portrait = { width: 2480, height: 3508 };
  var landscape = { width: 3508, height: 2480 };
  return isLandscape ? landscape : portrait;
}

async function stretchPromotedImagesToA4() {
  var figures = Array.from(document.querySelectorAll('figure.image-fullpage-auto'));
  var stretched = 0;

  await Promise.all(figures.map(function (figure) {
    return new Promise(function (resolve) {
      var img = figure.querySelector('img.evidence-img');
      if (!img || !img.complete || !img.naturalWidth || !img.naturalHeight) {
        resolve();
        return;
      }
      if (img.dataset.a4Stretched === '1') {
        resolve();
        return;
      }

      var landscape = figure.classList.contains('image-fullpage-landscape');
      var target = getA4TargetPixels(landscape);
      var canvas = document.createElement('canvas');
      canvas.width = target.width;
      canvas.height = target.height;
      var ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve();
        return;
      }

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      var originalSrc = img.getAttribute('src') || '';
      img.dataset.originalSrc = originalSrc;
      img.dataset.a4Stretched = '1';
      img.addEventListener('load', function () {
        stretched += 1;
        resolve();
      }, { once: true });
      img.addEventListener('error', function () {
        resolve();
      }, { once: true });
      img.src = canvas.toDataURL('image/jpeg', 0.92);
    });
  }));

  return stretched;
}

window.stretchPromotedImagesToA4 = stretchPromotedImagesToA4;

function initializePrintLayoutEnhancements() {
  installImageErrorPlaceholders();
  // Run once on initialization; PDF generation may call again after full image load.
  classifyOversizedEvidenceImages();
  stretchPromotedImagesToA4().catch(function () {});
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializePrintLayoutEnhancements);
} else {
  initializePrintLayoutEnhancements();
}

window.addEventListener('load', function () {
  classifyOversizedEvidenceImages();
  stretchPromotedImagesToA4().catch(function () {});
});
