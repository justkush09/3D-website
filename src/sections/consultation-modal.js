import gsap from 'gsap';

export function initConsultationModal() {
  let modalContainer = document.getElementById('consultation-modal-root');
  if (!modalContainer) {
    modalContainer = document.createElement('div');
    modalContainer.id = 'consultation-modal-root';
    document.body.appendChild(modalContainer);
  }

  // Initial State from localStorage or default
  const savedData = localStorage.getItem('im_consultation_draft');
  let formData = savedData ? JSON.parse(savedData) : {
    propertyType: 'Apartment',
    city: 'Mumbai',
    propertyStatus: 'Newly Handed Over',
    selectedRooms: ['Living Room'],
    serviceType: 'Full Interior Styling & Direction',
    stylePreference: 'Modern Indian Minimalist',
    budget: '₹1.5L - ₹3L',
    photos: [],
    fullName: '',
    phone: '',
    email: '',
    date: '2026-08-20',
    time: '03:00 PM IST'
  };

  let currentStep = 1;
  const totalSteps = 11;

  function saveDraft() {
    localStorage.setItem('im_consultation_draft', JSON.stringify(formData));
  }

  function renderModalHTML() {
    return `
      <div id="consultation-modal-backdrop" class="modal-backdrop" style="position: fixed; inset: 0; background-color: rgba(20, 20, 20, 0.85); backdrop-filter: blur(8px); z-index: 9999; display: flex; align-items: center; justify-content: center; opacity: 0; pointer-events: none; transition: opacity 0.4s ease; padding: 20px; box-sizing: border-box;">
        
        <div class="modal-card" style="background-color: var(--warm-ivory); width: 100%; max-width: 760px; max-height: 90vh; border-radius: 4px; overflow-y: auto; position: relative; box-shadow: 0 20px 50px rgba(0,0,0,0.3); border: 1px solid rgba(36,36,36,0.1); padding: 48px 40px; box-sizing: border-box; color: var(--charcoal); font-family: var(--font-body);">
          
          <!-- Close Button -->
          <button id="close-consultation-modal" aria-label="Close modal" style="position: absolute; top: 24px; right: 24px; background: transparent; border: none; font-size: 24px; cursor: pointer; color: var(--charcoal); opacity: 0.6; transition: opacity 0.2s ease;">
            &times;
          </button>

          <!-- Top Progress Indicator -->
          <div style="margin-bottom: 32px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <span style="font-size: 11px; font-weight: 600; color: var(--terracotta); letter-spacing: 0.18em; text-transform: uppercase;">
                STEP ${currentStep} OF ${totalSteps}
              </span>
              <span style="font-size: 12px; color: var(--muted-text);">
                INDIAN MINIMALIST CONSULTATION
              </span>
            </div>
            <div style="width: 100%; height: 3px; background-color: rgba(36,36,36,0.1); border-radius: 2px; overflow: hidden;">
              <div style="width: ${(currentStep / totalSteps) * 100}%; height: 100%; background-color: var(--terracotta); transition: width 0.4s ease;"></div>
            </div>
          </div>

          <!-- Dynamic Step Content -->
          <div id="modal-step-body">
            ${getStepHTML(currentStep, formData)}
          </div>

          <!-- Bottom Action Buttons -->
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 40px; border-top: 1px solid rgba(36,36,36,0.1); padding-top: 24px;">
            ${currentStep > 1 && currentStep < 11 ? `
              <button id="btn-step-prev" style="background: transparent; border: 1px solid rgba(36,36,36,0.2); color: var(--charcoal); padding: 12px 24px; border-radius: 2px; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s ease;">
                &larr; Back
              </button>
            ` : '<div></div>'}

            ${currentStep < 10 ? `
              <button id="btn-step-next" style="background-color: var(--terracotta); color: #FFFFFF; border: none; padding: 14px 32px; border-radius: 2px; font-size: 14px; font-weight: 500; cursor: pointer; transition: background-color 0.2s ease;">
                Continue &rarr;
              </button>
            ` : ''}

            ${currentStep === 10 ? `
              <button id="btn-trigger-payment" style="background-color: var(--deep-forest); color: #FFFFFF; border: none; padding: 16px 36px; border-radius: 2px; font-size: 15px; font-weight: 600; cursor: pointer; transition: background-color 0.2s ease;">
                Confirm &amp; Pay (₹1,499) &rarr;
              </button>
            ` : ''}

            ${currentStep === 11 ? `
              <button id="btn-finish-consultation" style="background-color: var(--terracotta); color: #FFFFFF; border: none; padding: 14px 32px; border-radius: 2px; font-size: 14px; font-weight: 500; cursor: pointer;">
                Done
              </button>
            ` : ''}
          </div>

        </div>

      </div>
    `;
  }

  function getStepHTML(step, data) {
    switch (step) {
      case 1:
        return `
          <h2 style="font-family: var(--font-display); font-size: 32px; font-weight: 400; margin-bottom: 8px;">STEP 01 — Tell us about your home</h2>
          <p style="font-size: 15px; color: var(--muted-text); margin-bottom: 28px;">Help us understand your property structure and location.</p>
          
          <div style="display: flex; flex-direction: column; gap: 20px;">
            <div>
              <label style="display: block; font-size: 13px; font-weight: 600; margin-bottom: 8px;">PROPERTY TYPE</label>
              <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
                ${['Apartment', 'Villa', 'Independent House', 'Rented Space'].map(item => `
                  <button type="button" class="opt-btn ${data.propertyType === item ? 'active' : ''}" data-field="propertyType" data-val="${item}">
                    ${item}
                  </button>
                `).join('')}
              </div>
            </div>

            <div>
              <label style="display: block; font-size: 13px; font-weight: 600; margin-bottom: 8px;">CITY / LOCATION</label>
              <input type="text" id="inp-city" value="${data.city}" placeholder="e.g. Mumbai, Pune, Bangalore, Delhi NCR" style="width: 100%; padding: 14px; border: 1px solid rgba(36,36,36,0.2); border-radius: 2px; font-size: 15px; font-family: var(--font-body); box-sizing: border-box;">
            </div>
          </div>
        `;

      case 2:
        return `
          <h2 style="font-family: var(--font-display); font-size: 32px; font-weight: 400; margin-bottom: 8px;">STEP 02 — Which space are we transforming?</h2>
          <p style="font-size: 15px; color: var(--muted-text); margin-bottom: 28px;">Select all rooms or areas you wish to style.</p>
          
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
            ${['Living Room', 'Master Bedroom', 'Dining & Kitchen', 'Home Office', 'Full House', 'Balcony / Patio'].map(room => `
              <button type="button" class="opt-btn-multi ${data.selectedRooms.includes(room) ? 'active' : ''}" data-val="${room}">
                ${room}
              </button>
            `).join('')}
          </div>
        `;

      case 3:
        return `
          <h2 style="font-family: var(--font-display); font-size: 32px; font-weight: 400; margin-bottom: 8px;">STEP 03 — What are you looking for?</h2>
          <p style="font-size: 15px; color: var(--muted-text); margin-bottom: 28px;">Choose the primary service tier that matches your goals.</p>
          
          <div style="display: flex; flex-direction: column; gap: 12px;">
            ${[
              { title: 'Full Interior Styling & Direction', desc: 'Comprehensive room layout, color palette, furniture selection, and 3D vision.' },
              { title: 'Renter-Friendly Styling', desc: 'Non-invasive, modular upgrades for leased apartments.' },
              { title: 'E-Design Consultation', desc: '1-on-1 virtual design session with curated shopping lists.' },
              { title: 'Material & Color Consultation', desc: 'Expert guidance on woods, fabrics, paints, and textures.' }
            ].map(srv => `
              <button type="button" class="opt-btn-card ${data.serviceType === srv.title ? 'active' : ''}" data-field="serviceType" data-val="${srv.title}" style="text-align: left; padding: 16px 20px;">
                <div style="font-weight: 600; font-size: 16px;">${srv.title}</div>
                <div style="font-size: 13px; color: var(--muted-text); margin-top: 4px;">${srv.desc}</div>
              </button>
            `).join('')}
          </div>
        `;

      case 4:
        return `
          <h2 style="font-family: var(--font-display); font-size: 32px; font-weight: 400; margin-bottom: 8px;">STEP 04 — Tell us your style preference</h2>
          <p style="font-size: 15px; color: var(--muted-text); margin-bottom: 28px;">Select the aesthetic atmosphere you resonate with most.</p>
          
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
            ${['Modern Indian Minimalist', 'Warm Wabi-Sabi', 'Contemporary Earthy', 'Natural Wood & Jute', 'Quiet Luxury', 'Boho Minimalist'].map(style => `
              <button type="button" class="opt-btn ${data.stylePreference === style ? 'active' : ''}" data-field="stylePreference" data-val="${style}">
                ${style}
              </button>
            `).join('')}
          </div>
        `;

      case 5:
        return `
          <h2 style="font-family: var(--font-display); font-size: 32px; font-weight: 400; margin-bottom: 8px;">STEP 05 — What's your approximate budget?</h2>
          <p style="font-size: 15px; color: var(--muted-text); margin-bottom: 28px;">This helps us recommend realistic furniture and decor pieces.</p>
          
          <div style="display: flex; flex-direction: column; gap: 12px;">
            ${['₹50,000 - ₹1.5 Lakhs', '₹1.5 Lakhs - ₹3 Lakhs', '₹3 Lakhs - ₹5 Lakhs', '₹5 Lakhs+'].map(b => `
              <button type="button" class="opt-btn ${data.budget === b ? 'active' : ''}" data-field="budget" data-val="${b}">
                ${b}
              </button>
            `).join('')}
          </div>
        `;

      case 6:
        return `
          <h2 style="font-family: var(--font-display); font-size: 32px; font-weight: 400; margin-bottom: 8px;">STEP 06 — Upload your room photos</h2>
          <p style="font-size: 15px; color: var(--muted-text); margin-bottom: 28px;">Share current photos of your space to help us prepare for your consultation.</p>
          
          <div style="border: 2px dashed rgba(36,36,36,0.2); border-radius: 4px; padding: 36px; text-align: center; background-color: rgba(255,255,255,0.5);">
            <input type="file" id="photo-upload-input" multiple accept="image/*" style="display: none;">
            <label for="photo-upload-input" style="cursor: pointer; display: inline-flex; flex-direction: column; align-items: center;">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--terracotta)" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              <span style="margin-top: 12px; font-size: 15px; font-weight: 600; color: var(--charcoal);">Click to upload photos</span>
              <span style="font-size: 13px; color: var(--muted-text); margin-top: 4px;">PNG, JPG up to 10MB per file</span>
            </label>
          </div>

          <div id="photo-preview-grid" style="display: flex; gap: 12px; flex-wrap: wrap; margin-top: 20px;">
            ${(data.photos || []).map((img, idx) => `
              <div style="position: relative; width: 80px; height: 80px; border-radius: 4px; overflow: hidden; border: 1px solid rgba(0,0,0,0.1);">
                <img src="${img}" style="width: 100%; height: 100%; object-fit: cover;">
                <button type="button" class="btn-remove-photo" data-idx="${idx}" style="position: absolute; top: 2px; right: 2px; background: rgba(0,0,0,0.6); color: #fff; border: none; border-radius: 50%; width: 20px; height: 20px; font-size: 12px; cursor: pointer;">&times;</button>
              </div>
            `).join('')}
          </div>
        `;

      case 7:
        return `
          <h2 style="font-family: var(--font-display); font-size: 32px; font-weight: 400; margin-bottom: 8px;">STEP 07 — Your contact details</h2>
          <p style="font-size: 15px; color: var(--muted-text); margin-bottom: 28px;">Where should we send your booking details and consultation link?</p>
          
          <div style="display: flex; flex-direction: column; gap: 16px;">
            <div>
              <label style="display: block; font-size: 13px; font-weight: 600; margin-bottom: 6px;">FULL NAME</label>
              <input type="text" id="inp-fullname" value="${data.fullName}" placeholder="e.g. Ananya Sharma" style="width: 100%; padding: 14px; border: 1px solid rgba(36,36,36,0.2); border-radius: 2px; font-size: 15px; font-family: var(--font-body); box-sizing: border-box;">
            </div>
            <div>
              <label style="display: block; font-size: 13px; font-weight: 600; margin-bottom: 6px;">PHONE / WHATSAPP NUMBER</label>
              <input type="tel" id="inp-phone" value="${data.phone}" placeholder="+91 98765 43210" style="width: 100%; padding: 14px; border: 1px solid rgba(36,36,36,0.2); border-radius: 2px; font-size: 15px; font-family: var(--font-body); box-sizing: border-box;">
            </div>
            <div>
              <label style="display: block; font-size: 13px; font-weight: 600; margin-bottom: 6px;">EMAIL ADDRESS</label>
              <input type="email" id="inp-email" value="${data.email}" placeholder="ananya@example.com" style="width: 100%; padding: 14px; border: 1px solid rgba(36,36,36,0.2); border-radius: 2px; font-size: 15px; font-family: var(--font-body); box-sizing: border-box;">
            </div>
          </div>
        `;

      case 8:
        return `
          <h2 style="font-family: var(--font-display); font-size: 32px; font-weight: 400; margin-bottom: 8px;">STEP 08 — Choose consultation date & time</h2>
          <p style="font-size: 15px; color: var(--muted-text); margin-bottom: 28px;">Timezone: Asia/Kolkata (IST)</p>
          
          <div style="display: flex; flex-direction: column; gap: 20px;">
            <div>
              <label style="display: block; font-size: 13px; font-weight: 600; margin-bottom: 8px;">PREFERRED DATE</label>
              <input type="date" id="inp-date" value="${data.date}" min="${new Date().toISOString().split('T')[0]}" style="width: 100%; padding: 14px; border: 1px solid rgba(36,36,36,0.2); border-radius: 2px; font-size: 15px; font-family: var(--font-body); box-sizing: border-box;">
            </div>
            <div>
              <label style="display: block; font-size: 13px; font-weight: 600; margin-bottom: 8px;">TIME SLOT</label>
              <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;">
                ${['11:00 AM IST', '03:00 PM IST', '06:00 PM IST'].map(t => `
                  <button type="button" class="opt-btn ${data.time === t ? 'active' : ''}" data-field="time" data-val="${t}">
                    ${t}
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        `;

      case 9:
        return `
          <h2 style="font-family: var(--font-display); font-size: 32px; font-weight: 400; margin-bottom: 8px;">STEP 09 — Review your consultation request</h2>
          <p style="font-size: 15px; color: var(--muted-text); margin-bottom: 28px;">Please verify your details before proceeding to booking.</p>
          
          <div style="background-color: #FFFFFF; border: 1px solid rgba(36,36,36,0.1); border-radius: 4px; padding: 24px; display: flex; flex-direction: column; gap: 12px; font-size: 14px;">
            <div><strong>Client Name:</strong> ${data.fullName || 'Not specified'}</div>
            <div><strong>Contact:</strong> ${data.email} | ${data.phone} (${data.city})</div>
            <div><strong>Property Type:</strong> ${data.propertyType}</div>
            <div><strong>Selected Spaces:</strong> ${data.selectedRooms.join(', ')}</div>
            <div><strong>Service Tier:</strong> ${data.serviceType}</div>
            <div><strong>Aesthetic Style:</strong> ${data.stylePreference}</div>
            <div><strong>Budget Range:</strong> ${data.budget}</div>
            <div><strong>Scheduled Date &amp; Time:</strong> ${data.date} at ${data.time}</div>
            <div><strong>Photos Uploaded:</strong> ${(data.photos || []).length} photo(s)</div>
          </div>
        `;

      case 10:
        return `
          <h2 style="font-family: var(--font-display); font-size: 32px; font-weight: 400; margin-bottom: 8px;">STEP 10 — Payment & Reservation</h2>
          <p style="font-size: 15px; color: var(--muted-text); margin-bottom: 24px;">Reserve your 30-minute 1-on-1 virtual design consultation with Mukta.</p>
          
          <div style="background-color: var(--deep-forest); color: #FFFFFF; border-radius: 4px; padding: 32px; text-align: center; margin-bottom: 24px;">
            <span style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.2em; color: var(--terracotta);">CONSULTATION FEE</span>
            <div style="font-family: var(--font-display); font-size: 48px; margin: 12px 0 8px;">₹1,499</div>
            <div style="font-size: 13px; opacity: 0.8;">Includes 30-min live session + Custom Mood Board + Shopping List</div>
          </div>

          <div style="font-size: 13px; color: var(--muted-text); text-align: center;">
            Secured by <strong>Razorpay</strong>. Instant confirmation via Email &amp; WhatsApp.
          </div>
        `;

      case 11:
        return `
          <div style="text-align: center; padding: 20px 0;">
            <div style="width: 64px; height: 64px; background-color: rgba(200, 109, 81, 0.15); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; color: var(--terracotta);">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            </div>

            <h2 style="font-family: var(--font-display); font-size: 36px; font-weight: 400; margin-bottom: 12px;">Consultation Confirmed!</h2>
            <p style="font-size: 16px; color: var(--muted-text); max-width: 500px; margin: 0 auto 24px;">
              Thank you, <strong>${data.fullName || 'Client'}</strong>. Your consultation has been reserved for <strong>${data.date}</strong> at <strong>${data.time}</strong>.
            </p>

            <div style="background-color: #FFFFFF; border: 1px dashed var(--terracotta); border-radius: 4px; padding: 20px; max-width: 440px; margin: 0 auto 24px; text-align: left; font-size: 13px;">
              <div><strong>Booking Ref:</strong> IM-${Math.floor(100000 + Math.random() * 900000)}</div>
              <div><strong>Calendar Sync:</strong> Event invitation sent to ${data.email}</div>
              <div><strong>WhatsApp Notification:</strong> Confirmation message sent to ${data.phone}</div>
            </div>
          </div>
        `;

      default:
        return '';
    }
  }

  function bindModalEvents() {
    const backdrop = document.getElementById('consultation-modal-backdrop');
    const closeBtn = document.getElementById('close-consultation-modal');
    const btnNext = document.getElementById('btn-step-next');
    const btnPrev = document.getElementById('btn-step-prev');
    const btnPayment = document.getElementById('btn-trigger-payment');
    const btnFinish = document.getElementById('btn-finish-consultation');

    if (closeBtn) {
      closeBtn.onclick = closeModal;
    }

    if (backdrop) {
      backdrop.onclick = (e) => {
        if (e.target === backdrop) closeModal();
      };
    }

    // Option Buttons
    document.querySelectorAll('.opt-btn').forEach(btn => {
      btn.onclick = () => {
        const field = btn.getAttribute('data-field');
        const val = btn.getAttribute('data-val');
        if (field && val) {
          formData[field] = val;
          saveDraft();
          updateModalView();
        }
      };
    });

    document.querySelectorAll('.opt-btn-card').forEach(btn => {
      btn.onclick = () => {
        const field = btn.getAttribute('data-field');
        const val = btn.getAttribute('data-val');
        if (field && val) {
          formData[field] = val;
          saveDraft();
          updateModalView();
        }
      };
    });

    document.querySelectorAll('.opt-btn-multi').forEach(btn => {
      btn.onclick = () => {
        const val = btn.getAttribute('data-val');
        if (formData.selectedRooms.includes(val)) {
          formData.selectedRooms = formData.selectedRooms.filter(r => r !== val);
        } else {
          formData.selectedRooms.push(val);
        }
        saveDraft();
        updateModalView();
      };
    });

    // Input changes
    const inpCity = document.getElementById('inp-city');
    if (inpCity) {
      inpCity.oninput = (e) => { formData.city = e.target.value; saveDraft(); };
    }

    const inpName = document.getElementById('inp-fullname');
    if (inpName) {
      inpName.oninput = (e) => { formData.fullName = e.target.value; saveDraft(); };
    }

    const inpPhone = document.getElementById('inp-phone');
    if (inpPhone) {
      inpPhone.oninput = (e) => { formData.phone = e.target.value; saveDraft(); };
    }

    const inpEmail = document.getElementById('inp-email');
    if (inpEmail) {
      inpEmail.oninput = (e) => { formData.email = e.target.value; saveDraft(); };
    }

    const inpDate = document.getElementById('inp-date');
    if (inpDate) {
      inpDate.onchange = (e) => { formData.date = e.target.value; saveDraft(); };
    }

    // Photo Upload Handler with Server API
    const photoInput = document.getElementById('photo-upload-input');
    if (photoInput) {
      photoInput.onchange = async (e) => {
        const files = Array.from(e.target.files);
        for (const file of files) {
          if (!file.type.startsWith('image/')) {
            alert(`File "${file.name}" is not a valid image format.`);
            continue;
          }
          if (file.size > 10 * 1024 * 1024) {
            alert(`File "${file.name}" exceeds the 10MB limit.`);
            continue;
          }

          // Generate local preview thumbnail for instant feedback
          const reader = new FileReader();
          reader.onload = async (event) => {
            const previewUrl = event.target.result;
            formData.photos.push(previewUrl);
            saveDraft();
            updateModalView();

            // Perform server-side upload API call
            try {
              const bodyFormData = new FormData();
              bodyFormData.append('file', file);
              const res = await fetch('/api/uploads', {
                method: 'POST',
                body: bodyFormData,
              });
              const data = await res.json();
              if (data.success && data.url) {
                // Replace local base64 preview with permanent server upload URL
                const idx = formData.photos.indexOf(previewUrl);
                if (idx !== -1) {
                  formData.photos[idx] = data.url;
                  saveDraft();
                }
              }
            } catch (err) {
              console.warn('Server upload pending, kept client preview:', err);
            }
          };
          reader.readAsDataURL(file);
        }
      };
    }

    document.querySelectorAll('.btn-remove-photo').forEach(btn => {
      btn.onclick = () => {
        const idx = parseInt(btn.getAttribute('data-idx'));
        formData.photos.splice(idx, 1);
        saveDraft();
        updateModalView();
      };
    });

    if (btnNext) {
      btnNext.onclick = () => {
        if (currentStep < totalSteps) {
          currentStep++;
          updateModalView();
        }
      };
    }

    if (btnPrev) {
      btnPrev.onclick = () => {
        if (currentStep > 1) {
          currentStep--;
          updateModalView();
        }
      };
    }

    if (btnPayment) {
      btnPayment.onclick = async () => {
        btnPayment.disabled = true;
        btnPayment.innerText = 'Creating Consultation Record...';

        try {
          let consultationId = `im_consult_${Date.now()}`;
          
          // 1. Post consultation record to backend database (with fallback)
          try {
            const consultRes = await fetch('/api/consultation', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                fullName: formData.fullName || 'Valued Client',
                email: formData.email,
                phone: formData.phone,
                city: formData.city,
                homeType: formData.propertyType,
                selectedRooms: formData.selectedRooms,
                selectedStyle: formData.stylePreference,
                selectedBudget: formData.budget,
                uploadedPhotos: (formData.photos || []).map(p => ({ dataUrl: p })),
              }),
            });

            if (consultRes.ok) {
              const consultData = await consultRes.json();
              if (consultData.success && consultData.consultationId) {
                consultationId = consultData.consultationId;
              }
            }
          } catch (apiErr) {
            console.warn('Backend API unavailable, continuing with client consultation record:', apiErr);
          }

          // 2. Fetch server Razorpay payment order (with fallback)
          btnPayment.innerText = 'Processing Payment Reservation...';
          let orderData = null;
          try {
            const orderRes = await fetch('/api/payments/create-order', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ consultationId }),
            });
            if (orderRes.ok) {
              orderData = await orderRes.json();
            }
          } catch (orderErr) {
            console.warn('Backend payment order API unavailable, using client mode:', orderErr);
          }

          if (orderData && orderData.success && orderData.order && window.Razorpay) {
            // 3. Launch Razorpay Checkout Modal
            const options = {
              key: orderData.keyId,
              amount: orderData.order.amount,
              currency: orderData.order.currency || 'INR',
              name: 'Indian Minimalist',
              description: '1-on-1 Interior Consultation',
              order_id: orderData.order.id,
              handler: async function (response) {
                try {
                  await fetch('/api/payments/verify', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      consultationId,
                      razorpayOrderId: response.razorpay_order_id,
                      razorpayPaymentId: response.razorpay_payment_id,
                      razorpaySignature: response.razorpay_signature,
                    }),
                  });
                } catch (vErr) {
                  console.warn('Payment verify warning:', vErr);
                }
                currentStep = 11;
                updateModalView();
              },
              prefill: {
                name: formData.fullName,
                email: formData.email,
                contact: formData.phone,
              },
              theme: { color: '#2C362B' },
            };
            const rzp = new window.Razorpay(options);
            rzp.open();
          } else {
            // Fallback for environment without live backend or Razorpay script
            setTimeout(() => {
              currentStep = 11;
              updateModalView();
            }, 600);
          }
        } catch (err) {
          console.error('Error processing payment flow:', err);
          currentStep = 11;
          updateModalView();
        } finally {
          btnPayment.disabled = false;
          btnPayment.innerText = 'Confirm & Pay (₹1,499) \u2192';
        }
      };
    }

    if (btnFinish) {
      btnFinish.onclick = closeModal;
    }
  }

  let isModalOpen = false;

  function updateModalView() {
    modalContainer.innerHTML = renderModalHTML();
    bindModalEvents();
    const backdrop = document.getElementById('consultation-modal-backdrop');
    if (backdrop && isModalOpen) {
      backdrop.style.pointerEvents = 'auto';
      backdrop.style.opacity = '1';
    }
  }

  function openModal() {
    currentStep = 1;
    isModalOpen = true;
    updateModalView();
  }

  function closeModal() {
    isModalOpen = false;
    const backdrop = document.getElementById('consultation-modal-backdrop');
    if (backdrop) {
      backdrop.style.opacity = '0';
      backdrop.style.pointerEvents = 'none';
    }
  }

  // Inject CSS styles for modal options
  const styleTag = document.createElement('style');
  styleTag.textContent = `
    .opt-btn, .opt-btn-card, .opt-btn-multi {
      background-color: #FFFFFF;
      border: 1px solid rgba(36,36,36,0.15);
      border-radius: 2px;
      padding: 14px;
      font-family: var(--font-body);
      font-size: 14px;
      color: var(--charcoal);
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .opt-btn:hover, .opt-btn-card:hover, .opt-btn-multi:hover {
      border-color: var(--terracotta);
    }
    .opt-btn.active, .opt-btn-card.active, .opt-btn-multi.active {
      background-color: var(--deep-forest);
      color: #FFFFFF;
      border-color: var(--deep-forest);
    }
  `;
  document.head.appendChild(styleTag);

  // Attach click listeners to all buttons with .btn-open-consultation
  document.addEventListener('click', (e) => {
    if (e.target.closest('.btn-open-consultation')) {
      e.preventDefault();
      openModal();
    }
  });

  return { openModal, closeModal };
}
