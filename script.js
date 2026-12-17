/**
 * DEEPAK A - PORTFOLIO INTERACTIVITY SCRIPT (2026)
 * Vanilla JavaScript (Zero external framework dependencies)
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. EMBEDDED OFFICIAL RESUME BASE64 & DIRECT DOWNLOAD
  // --------------------------------------------------------------------------
  const RESUME_BASE64 = "JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgaHR0cDovL3d3dy5yZXBvcnRsYWIuY29tCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQ29udGVudHMgOSAwIFIgL01lZGlhQm94IFsgMCAwIDYxMiA3OTIgXSAvUGFyZW50IDggMCBSIC9SZXNvdXJjZXMgPDwKL0ZvbnQgMSAwIFIgL1Byb2NTZXQgWyAvUERGIC9UZXh0IC9JbWFnZUIgL0ltYWdlQyAvSW1hZ2VJIF0KPj4gL1JvdGF0ZSAwIC9UcmFucyA8PAoKPj4gCiAgL1R5cGUgL1BhZ2UKPj4KZW5kb2JqCjUgMCBvYmoKPDwKL0NvbnRlbnRzIDEwIDAgUiAvTWVkaWFCb3ggWyAwIDAgNjEyIDc5MiBdIC9QYXJlbnQgOCAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKNiAwIG9iago8PAovUGFnZU1vZGUgL1VzZU5vbmUgL1BhZ2VzIDggMCBSIC9UeXBlIC9DYXRhbG9nCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9BdXRob3IgKFwoYW5vbnltb3VzXCkpIC9DcmVhdGlvbkRhdGUgKEQ6MjAyNjEwMDMwODAyNTctMDUnMDAnKSAvQ3JlYXRvciAoXCh1bnNwZWNpZmllZFwpKSAvS2V5d29yZHMgKCkgL01vZERhdGUgKEQ6MjAyNjEwMDMwODAyNTctMDUnMDAnKSAvUHJvZHVjZXIgKFJlcG9ydExhYiBQREYgTGlicmFyeSAtIHd3dy5yZXBvcnRsYWIuY29tKSAKICAvU3ViamVjdCAoXCh1bnNwZWNpZmllZFwpKSAvVGl0bGUgKFwoYW5vbnltb3VzXCkpIC9UcmFwcGVkIC9GYWxzZQo+PgplbmRvYmoKOCAwIG9iago8PAovQ291bnQgMiAvS2lkcyBbIDQgMCBSIDUgMCBSIF0gL1R5cGUgL1BhZ2VzCj4+CmVuZG9iago5IDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDIzOTAKPj4Kc3RyZWFtCkdhdUhMZ0pbJyYmcS9wbm5tczI5PnBFPVtnLHVKayFrU0tuW2FbKUYnRShncCRFTWFgVWFfUjpdV2lRbj1kJD5LNjs4LUlLYEc+ZDtKKU1hUVciJC9yJEQlOUJFTjJwX1dgP0lAUiwvS2A2cDFCRG5sbUVyXURDOjQiVVA+X25xbzVTPlAmWStXYj1uODEsVmUxdV9XP21YU0NbaUJsVU5ELVVZKWxQYTBcbFBiZGVlXi5VN2hvKl1IJSonMHU1UE09c3FcP3R0NjI1WGBII2ppVHBrbGg1PFthMStjVDdobEQvVGgqWS1QaGFCYHRRPT0hWFpLNjI8UT4tPkEyclpxTE9pPW9YImEmYFBpMEgzMi5ZLGdZKlxyKnIuMVtJJ1pqUyU7I2dDLmpXZmRzTS4/RUBiM3BUIyRxb0ZNNFJBITNWYSptakYsV0ZFUXAtIUltSV5IM1EqNiJeTWRHW2daUGRyamJwPls0J3FeXCNEb1tUZ203Z11vMT5LY2RqWT1BblVXLnBvKCVeJl5Tci9WYFslWCgtQTM7XHVxcmVgUEczTlw9P09BMUoiO21iLVRSRydwaE0iWDw1MmpTamFrVHBERi5kZUk5WDBoYWJMIzNjLThSL144MFArU2IlMVlDL15Ga1VPWkhmYmRvIjlsbCokM0FPdV5GZDFGOywhczlcNT5xaGs/SztyITk3RStLanFJK2ZDJDtXQDU5Pi5aaGQ9MVRxJW5OIzo0TWwtSHU4USVkPERkQUcvPjdba1FZXWZkbCo7JylIcFYoayF0c3I3X0E/Ny9kPV9HTDxDRFwwalhDZCJsZU8yQ0cxZEpsNzlHU1dfW2B0WSluJUs5P0FFTz1VXmQpbmNwWEkkcDlJRCItNHQkX0JcJUpWJWUzYCFtLi9eaXQ3bFo5OmcxRz1aSEoqSidUPGRPUHNjXkgtRjVHYXUpc25dVkg9PkpDTjRqXFJDbS9SSCUta0d1aiQscSVVOXRQWW1TNUNjLWFgS1ZvNj9ebVcsKjRHQWg0SC0sQzZXS15YZzBnazkiJkdcS08kSTpMYkwxTGw4bThJcE9bOCZDYVpdL18yZmBzJipNZjMpWVNETUxPL15YMCclZWA2cWdETi9WZlNdUD5mWk4la3JwTmJqTmtca2plYjZiUGI7InIrK1leRmooNWJfS1EsM1xaPU9KVStCZUNPQ0xOMSRXLmBoZXImU0c3YlRJYTNgQyEtSF1aTytZK1Y3T2FCOG9WPTAuLGRMKzBbbTIzXEhcWGUtMmQ/M2tWdUA6W1VSU1RXIzgsXlRXPT5jLyomKEI7KGU1Xm1FWDNvY102aT9oW1ttIVVrSi1GOiYrRy5nTUw2M3FGIV8hXyYwJnUhRE01TE1kXTddUEIjTGFcJG4nTVgvKFNPVCNGWkYwZSxiZG4nXl4jNW89I0RxVW1qXDdVJFNOQDRTbFAnOElePyk/MilmazxUKUxRKU44NjhpT0glQFYjQ1ErQUFRJCY+WjVsJmMxUDBDY185LStMbiQiZ11YMWZPRkZmczIpOUtxRiJbJEtUTktwUzw/JiJBUXU9OnI0VGtJRyspIzwuL1UsXi45dSIiXD5kK0k3OHFsTzcvVHNrKmdSQTUmSzpvSiJMXWZBQVtybV9lPktlXnVVZT1tcyg7a2EtMnIvKCYkLzEiRDFGPytnSUtxZmxcVihXMFp0OXE7NXBJXVxuMm5cLDFuZUM3RC4vTEVVQCZpWlkkSkUlSCZccDBFMEBAJiFybytvJilgdEQjcko9KyIzI08zJDQmKzZmYDsiWmZuTDgsRTFvR2pYaEtyX1xAVy82T1M7ZiVII0xGWHJDPyQ/bGIwIj5DUEtNOms9NCNyRC1mbURmaEAoUiFKR2o8aTBJdHNgPXNZaW5NWi50Q1YzQl5sIk8sayhaRyIsZydoU2ErWkNGQmhpTT8scE4kQChuTGJeOTkjbHJbcGVHJzFgXzhwUGNeUSFPZGMwT2twbF1RJiJ1JXAmSTROa0pWWUlrTmM7VidncTJONDIkYVktQkc4RDdKNElncyQoQ2orcCdHa2JDWE5FPUYmRGlHKW1zRURcV2dAMCE/Ojg7M2ZsZkdnT1QxNTsqbkhxclkjcVAoNEZCWD8/N29YYHJSWklBY2p1TnUzKEklMTxcRiJzTWJxKjJcajR0KWBZZUIzMEFecS9vbWNST3JFN2RAL11PaUNkU0lSbzo+OUg2ZkpHWkM1Nzo2MissIjU6KEJZQ2RPXl9ESCM2SCZKNWpbPWBFOklfXzkiRnMlOilQSG47OTREPU1OcD0nRFckUjNXMF1lRjFELy51TDkoLCxIa3QjREcsIzFXWz1LU1ZlXlRLY1IqVnJHNms/LzovVzVqSGg/ZnJQPFokIiwsck5vPC5kOyRqcU1TSzFSRWRuPTBgLnVIIzNpPUtJYGwxSTxkRF1MRzJOXyRYQSFqPnEqRmBCV1JZMGpwYkpmTDlRMmkqQzlwXWtIZG9tLyVQY2UqTUEtOlEwJD4+a2k1XGhsIlVPXCs7WUAzSj5HYD9LNjxYQDlVVmh0dF9sdUdwImotS0ZKPFRUXGldPEleYyc4ZTVEbDVDMGQ6RVkmJVhVcyNAXmNmLVQyJ2wzaWMjTWRbSmEmMUcoS2VkU3IlYzs2JDgpQGFrTDNxMXNjPE9hVmpsJydrbztNaU4kKjs3Lz1CU2ZwZzZGKzczV3VGMXRkVE0vJ0YzQzE/bT8kc3VHNTdWL28/KCwvXio8NCU+OzRPJ1hEUFlgb2ZkZ1JSXlZGXl9BKCRsQHNNQldrQmIzSClubj89ZnI3P00lY1sjbkpwaypoMFpZIyo9MSFlSSxoRiJJNipgQT5NJTRbWFpUMExnRFcsQzMtc0RTRVZaXT1PT2trbCcpQlUhb0tJJEZyaTdgRlZCcnIzOStBPHR1SClAKDEvYUpfNlJEb0QzP2BINGtaSjExWFZbVll1MSlAI0V1PFo9WlhzVmM3LT1nTjNWQDI+YFFcXF83TzJuWXFwcWlSS2doU0FINiRXL2RNRC0kS2liPnJMSSk0L25oUlUyS2FVaW5zZ2gpIVxEWEsvbmtJcFZSdWRBUDEvPTVqXF4oSDhVTGxaKW5QTTFlTV9tKj9cYD5zKS4mK0hjK2lBOSRdSW5INUVaIVBdWFd0czJ0Zi9rZUQnJGQvRn4+ZW5kc3RyZWFtCmVuZG9iagoxMCAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCA3NDcKPj4Kc3RyZWFtCkdhdG04OTJqUyEmQUk9L0hxM0InajEiJlkuIlRmRVRZcWonPlNMREllXTpXPGJASyUuaG1IclRQYkZMI1BPWzlEWF1PaVdpRVpzSD8hZFFUQ1okYl1sJUtBZzglKydlM1soZUViZCxYQk9aLWcqNSpAJV5BO1dDPVFjKjs2YSxBYmEnI08vQDAxWi8zRV5ZVlE6SmBicTt0bCFwXjJEOnQ0YVFhYCJEPWl1KCg+Q2s+QTg1Yz9rImNuUUhVdGhXRjdaKVteTjxzQCZjSm9RKkF0LU1DL25RbTcqUVtYQzk7S2FPKW40USdiTUxlaT80biI1L0c+cSk+bmE3ZGwqOzZbcis+LSpPa2IqR0NiQlw+QC9kNWZRbkZEMDwhLUVsamI+JjRDLGE8b1pEcCliWWIlTVMnaSRsbWdrXElRc2M9LyZSY0RfKEYhRlBDJEhPbC9cRDpdXT5dbGM/VVgsNzFeOmcjbEcjS14tS04nQzglJUU1aDpJWWFWLTE+cmxmYFlWUGpEPVJbLVA4Q0VQYE0jaD8jIzlTZm41YFhdWGFDTltsXyQxSC5tU2lJaTBePUw7dWpHRm9NKzgjTWxycCs3VyYjLVNdQTQiIWxEWClPXmdrY1trRFohKkAoVnJpWickJmBhNWQvPCZvXUdgQW9QdWsxUV5jYGJTJVVmQGU7OG91N2JIKGdjUWFmLzQiSzVfSyNnXm8iQDM/ZyE7RGcpZVhyb1RxJUhwWGsmNDRYcjpfJm9eQShuPTYjVVNLJnJqKGdaN1hsaSpmb19iKyY7IVthKCo9bS43STFLJSIvYmcmMissJ1grZD5MRD4nRzFgYyU6J2ErbEEtSS5tKVZIOV1aV0RZRysuI0RZNFFOPVRSOCd0KFIxTV8yPW5ibGpKTFtcRWI1O0tiNEtLUFhLNT9yTEdAOiVQSl8wXldjS2prOlI6U1NmUyhNSVhJQSRiXHNBYENmQlNqQC4wdD5EKD1BLyRPTG9+PmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDExCjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDA3MyAwMDAwMCBuIAowMDAwMDAwMTE0IDAwMDAwIG4gCjAwMDAwMDAyMjEgMDAwMDAgbiAKMDAwMDAwMDMzMyAwMDAwMCBuIAowMDAwMDAwNTI2IDAwMDAwIG4gCjAwMDAwMDA3MjAgMDAwMDAgbiAKMDAwMDAwMDc4OCAwMDAwMCBuIAowMDAwMDAxMDcxIDAwMDAwIG4gCjAwMDAwMDExMzYgMDAwMDAgbiAKMDAwMDAwMzYxNyAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9JRCAKWzxjMzkxMGY2MTY4MTZkMTJjMzFkZjg1MGRhNmY0NTc5ZT48YzM5MTBmNjE2ODE2ZDEyYzMxZGY4NTBkYTZmNDU3OWU+XQolIFJlcG9ydExhYiBnZW5lcmF0ZWQgUERGIGRvY3VtZW50IC0tIGRpZ2VzdCAoaHR0cDovL3d3dy5yZXBvcnRsYWIuY29tKQoKL0luZm8gNyAwIFIKL1Jvb3QgNiAwIFIKL1NpemUgMTEKPj4Kc3RhcnR4cmVmCjQ0NTUKJSVFT0YK";

  function triggerResumeDownload() {
    try {
      const byteCharacters = atob(RESUME_BASE64);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(blob);

      const downloadLink = document.createElement('a');
      downloadLink.href = blobUrl;
      downloadLink.download = 'Deepak_A_Resume.pdf';
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);

      setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
    } catch (e) {
      console.warn('Direct blob download fallback:', e);
      window.open('resume/index.html', '_blank');
    }
  }

  // Intercept all resume download buttons to guarantee instant zero-error PDF download
  const resumeDownloadBtns = document.querySelectorAll('a[download="Deepak_A_Resume.pdf"], .download-resume-btn');
  resumeDownloadBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      triggerResumeDownload();
    });
  });

  // --------------------------------------------------------------------------
  // 2. THEME TOGGLE (Dark / Light Mode)
  // --------------------------------------------------------------------------
  const themeToggle = document.getElementById('theme-toggle');
  const htmlRoot = document.documentElement;

  const savedTheme = localStorage.getItem('deepak_portfolio_theme') || 'dark';
  htmlRoot.setAttribute('data-theme', savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = htmlRoot.getAttribute('data-theme');
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      htmlRoot.setAttribute('data-theme', nextTheme);
      localStorage.setItem('deepak_portfolio_theme', nextTheme);
    });
  }

  // --------------------------------------------------------------------------
  // 3. MOBILE NAVIGATION MENU
  // --------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-nav-cta a');

  function toggleMobileMenu(forceClose = false) {
    if (!mobileMenuBtn || !mobileNav) return;
    
    const isOpen = forceClose ? false : !mobileNav.classList.contains('open');
    mobileNav.classList.toggle('open', isOpen);
    mobileMenuBtn.classList.toggle('active', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileMenu();
    });
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      toggleMobileMenu(true);
    });
  });

  document.addEventListener('click', (e) => {
    if (mobileNav && mobileNav.classList.contains('open')) {
      const header = document.getElementById('header');
      if (header && !header.contains(e.target)) {
        toggleMobileMenu(true);
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('open')) {
      toggleMobileMenu(true);
    }
  });

  // --------------------------------------------------------------------------
  // 4. HEADER SCROLL EFFECT & BACK TO TOP BUTTON
  // --------------------------------------------------------------------------
  const header = document.getElementById('header');
  const backToTopBtn = document.getElementById('back-to-top');

  function handleScroll() {
    const scrollY = window.scrollY || window.pageYOffset;

    if (header) {
      if (scrollY > 30) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --------------------------------------------------------------------------
  // 5. SCROLLSPY (ACTIVE NAVIGATION HIGHLIGHT)
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.desktop-nav .nav-link');

  function updateActiveNavLink() {
    const scrollY = window.scrollY + 120;

    sections.forEach((section) => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 80;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        desktopNavLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });

  // --------------------------------------------------------------------------
  // 6. COPY TO CLIPBOARD HELPERS & BUTTONS
  // --------------------------------------------------------------------------
  async function copyTextToClipboard(text) {
    if (!text) return false;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) {
      console.error('Clipboard API failed, trying fallback:', err);
    }

    try {
      const tempInput = document.createElement('textarea');
      tempInput.value = text;
      tempInput.style.position = 'fixed';
      tempInput.style.top = '0';
      tempInput.style.left = '0';
      tempInput.style.opacity = '0';
      document.body.appendChild(tempInput);
      tempInput.focus();
      tempInput.select();
      const succeeded = document.execCommand('copy');
      document.body.removeChild(tempInput);
      return succeeded;
    } catch (fallbackErr) {
      console.error('Fallback copy failed:', fallbackErr);
      return false;
    }
  }

  const copyButtons = document.querySelectorAll('.copy-btn');

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const textToCopy = btn.getAttribute('data-copy');
      const copied = await copyTextToClipboard(textToCopy);
      if (!copied) return;

      btn.classList.add('copied');
      const tooltip = btn.querySelector('.copy-tooltip');
      if (tooltip) tooltip.textContent = 'Copied!';

      setTimeout(() => {
        btn.classList.remove('copied');
        if (tooltip) tooltip.textContent = 'Copy';
      }, 2000);
    });
  });

  // --------------------------------------------------------------------------
  // 7. LET'S CONNECT CARD - COPY EMAIL WITH NOTIFICATION
  // --------------------------------------------------------------------------
  const connectCopyBtn = document.getElementById('connect-copy-email');
  const connectCopyToast = document.getElementById('connect-copy-toast');
  let connectToastTimer = null;

  if (connectCopyBtn) {
    connectCopyBtn.addEventListener('click', async () => {
      const emailToCopy = connectCopyBtn.getAttribute('data-copy');
      const copied = await copyTextToClipboard(emailToCopy);
      if (!copied) return;

      const label = connectCopyBtn.querySelector('.connect-copy-label');
      connectCopyBtn.classList.add('copied');
      if (label) label.textContent = 'Copied!';
      if (connectCopyToast) {
        connectCopyToast.classList.add('visible');
        connectCopyToast.setAttribute('aria-hidden', 'false');
      }

      clearTimeout(connectToastTimer);
      connectToastTimer = setTimeout(() => {
        connectCopyBtn.classList.remove('copied');
        if (label) label.textContent = 'Copy Email';
        if (connectCopyToast) {
          connectCopyToast.classList.remove('visible');
          connectCopyToast.setAttribute('aria-hidden', 'true');
        }
      }, 2500);
    });
  }

  // --------------------------------------------------------------------------
  // 8. DYNAMIC YEAR
  // --------------------------------------------------------------------------
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // --------------------------------------------------------------------------
  // 9. SUBTLE GREEN DIGITAL STREAM BACKGROUND ANIMATION
  // --------------------------------------------------------------------------
  function initSubtleMatrixBackground() {
    const canvas = document.getElementById('matrix-bg');
    if (!canvas) return;

    // Respect reduced motion accessibility setting
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }, { passive: true });

    const CHARS = ['0', '1', '0', '1', '1', '0', '0', '1', '0', '1'];
    const FONT_SIZE = 13;
    const TOTAL_BURST_DURATION = 3500; // ~3.5 seconds per burst

    let isBurstActive = false;
    let burstStartTime = 0;
    let burstColumns = [];
    let animationFrameId = null;
    let burstTimerId = null;

    function createBurstStreams() {
      const isMobile = window.innerWidth < 768;
      // 12–14 columns on desktop (+10 more columns), 6–8 on mobile
      const numColumns = isMobile 
        ? Math.floor(Math.random() * 3) + 6   // 6 to 8 columns on mobile
        : Math.floor(Math.random() * 3) + 12; // 12 to 14 columns on desktop
      
      const columns = [];
      const sectionWidth = width / (numColumns + 1);

      for (let i = 0; i < numColumns; i++) {
        const baseCenterX = (i + 1) * sectionWidth;
        const xPos = baseCenterX + (Math.random() * (sectionWidth * 0.6) - (sectionWidth * 0.3));
        const length = Math.floor(Math.random() * 10) + 8; // 8–17 digits
        const streamChars = Array.from({ length }, () => CHARS[Math.floor(Math.random() * CHARS.length)]);
        // Stagger vertical start positions for natural cascading effect
        const startY = (Math.random() * height * 0.35) - 30;
        const speed = (height * 0.38) / (TOTAL_BURST_DURATION / 1000) * (0.80 + Math.random() * 0.4);

        columns.push({
          x: Math.floor(xPos),
          startY: startY,
          speed: speed,
          length: length,
          chars: streamChars,
          updateInterval: Math.floor(Math.random() * 6) + 4,
          frameCounter: 0
        });
      }

      return columns;
    }

    function render(timestamp) {
      if (!isBurstActive) return;

      const elapsed = timestamp - burstStartTime;

      if (elapsed >= TOTAL_BURST_DURATION) {
        ctx.clearRect(0, 0, width, height);
        isBurstActive = false;
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        scheduleNextBurst();
        return;
      }

      // Smooth opacity envelope: fade-in (500ms), hold, fade-out (900ms)
      let globalAlpha = 1;
      const fadeInDuration = 500;
      const fadeOutDuration = 900;
      const fadeOutStart = TOTAL_BURST_DURATION - fadeOutDuration;

      if (elapsed < fadeInDuration) {
        globalAlpha = elapsed / fadeInDuration;
      } else if (elapsed > fadeOutStart) {
        globalAlpha = Math.max(0, 1 - (elapsed - fadeOutStart) / fadeOutDuration);
      }

      ctx.clearRect(0, 0, width, height);

      const isDarkTheme = document.documentElement.getAttribute('data-theme') !== 'light';

      ctx.font = `${FONT_SIZE}px 'Fira Code', ui-monospace, monospace`;
      ctx.textAlign = 'center';

      const timeSec = elapsed / 1000;

      burstColumns.forEach((col) => {
        col.frameCounter++;
        if (col.frameCounter % col.updateInterval === 0) {
          const randIdx = Math.floor(Math.random() * col.chars.length);
          col.chars[randIdx] = CHARS[Math.floor(Math.random() * CHARS.length)];
        }

        const headY = col.startY + (col.speed * timeSec);

        for (let j = 0; j < col.length; j++) {
          const charY = headY - (j * (FONT_SIZE + 4));

          if (charY >= -20 && charY <= height + 20) {
            const isHead = j === 0;
            const isNearHead = j === 1;

            if (isDarkTheme) {
              // NIGHT / DARK MODE (Original soft mint/emerald glow)
              if (isHead) {
                ctx.fillStyle = `rgba(110, 231, 183, ${0.45 * globalAlpha})`;
                ctx.shadowColor = 'rgba(16, 185, 129, 0.35)';
                ctx.shadowBlur = 4;
              } else if (isNearHead) {
                ctx.fillStyle = `rgba(52, 211, 153, ${0.30 * globalAlpha})`;
                ctx.shadowColor = 'transparent';
                ctx.shadowBlur = 0;
              } else {
                const tailRatio = 1 - (j / col.length);
                const charOpacity = Math.max(0.04, tailRatio * 0.20) * globalAlpha;
                ctx.fillStyle = `rgba(16, 185, 129, ${charOpacity})`;
                ctx.shadowColor = 'transparent';
                ctx.shadowBlur = 0;
              }
            } else {
              // DAY / LIGHT MODE (Clear, rich, vivid cyber emerald)
              if (isHead) {
                ctx.fillStyle = `rgba(4, 120, 87, ${0.85 * globalAlpha})`;
                ctx.shadowColor = 'rgba(5, 150, 105, 0.40)';
                ctx.shadowBlur = 3;
              } else if (isNearHead) {
                ctx.fillStyle = `rgba(5, 150, 105, ${0.70 * globalAlpha})`;
                ctx.shadowColor = 'transparent';
                ctx.shadowBlur = 0;
              } else {
                const tailRatio = 1 - (j / col.length);
                const charOpacity = Math.max(0.18, tailRatio * 0.50) * globalAlpha;
                ctx.fillStyle = `rgba(16, 185, 129, ${charOpacity})`;
                ctx.shadowColor = 'transparent';
                ctx.shadowBlur = 0;
              }
            }

            ctx.fillText(col.chars[j], col.x, charY);
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    }

    function startBurst() {
      if (document.hidden) {
        scheduleNextBurst();
        return;
      }

      isBurstActive = true;
      burstStartTime = performance.now();
      burstColumns = createBurstStreams();
      animationFrameId = requestAnimationFrame(render);
    }

    function scheduleNextBurst() {
      if (burstTimerId) clearTimeout(burstTimerId);
      // Interval decreased to 4 to 5 seconds (4000ms - 5000ms)
      const randomDelay = Math.floor(4000 + Math.random() * 1000);
      burstTimerId = setTimeout(startBurst, randomDelay);
    }

    // Schedule the initial burst shortly after load (2 seconds)
    burstTimerId = setTimeout(startBurst, 2000);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (burstTimerId) clearTimeout(burstTimerId);
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        ctx.clearRect(0, 0, width, height);
        isBurstActive = false;
      } else {
        scheduleNextBurst();
      }
    });
  }

  initSubtleMatrixBackground();
});
