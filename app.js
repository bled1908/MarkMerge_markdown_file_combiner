'use strict';

/* ═══════════════════════════════════════════════════════════
   FileManager — tracks the list of uploaded files in order
   ═══════════════════════════════════════════════════════════ */
class FileManager {
  constructor() {
    this._files = []; // { id, file, name, size, content }
    this._nextId = 1;
    this.onChange = null; // callback
  }

  get files() { return this._files; }
  get count() { return this._files.length; }

  /** Add File objects (reads content); skips dupes by name */
  async addFiles(fileList) {
    const entries = Array.from(fileList);
    const accepted = [], rejected = [];

    for (const f of entries) {
      if (!this._isMarkdown(f)) { rejected.push(f.name); continue; }
      if (this._files.some(e => e.name === f.name)) { rejected.push(f.name + ' (duplicate)'); continue; }
      const content = await this._read(f);
      this._files.push({ id: this._nextId++, file: f, name: f.name, size: f.size, content });
      accepted.push(f.name);
    }

    this._notify();
    return { accepted, rejected };
  }

  removeById(id) {
    this._files = this._files.filter(e => e.id !== id);
    this._notify();
  }

  reorder(fromIndex, toIndex) {
    if (fromIndex === toIndex) return;
    const item = this._files.splice(fromIndex, 1)[0];
    this._files.splice(toIndex, 0, item);
    this._notify();
  }

  clear() { this._files = []; this._notify(); }

  combine(separatorMode) {
    return this._files.map(e => e.content).join(this._sep(separatorMode));
  }

  totalChars() { return this._files.reduce((s, e) => s + e.content.length, 0); }
  totalLines() { return this._files.reduce((s, e) => s + e.content.split('\n').length, 0); }

  _isMarkdown(f) { return /\.(md|markdown)$/i.test(f.name); }

  _read(f) {
    return new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => res(r.result);
      r.onerror = () => rej(r.error);
      r.readAsText(f, 'utf-8');
    });
  }

  _sep(mode) {
    switch (mode) {
      case 'blank':  return '\n\n';
      case 'hr':     return '\n\n---\n\n';
      case 'h2':     return '\n\n## ──────────\n\n';
      default:       return '\n';
    }
  }

  _notify() { if (this.onChange) this.onChange(); }
}


/* ═══════════════════════════════════════════════════════════
   Toast — lightweight notification system
   ═══════════════════════════════════════════════════════════ */
class Toast {
  constructor(containerId) {
    this.el = document.getElementById(containerId);
  }

  show(message, type = 'info', duration = 3000) {
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    const icons = { success: '✓', error: '✕', info: 'ℹ' };
    t.innerHTML = `<span>${icons[type] || 'ℹ'}</span> <span>${message}</span>`;
    this.el.appendChild(t);
    setTimeout(() => {
      t.style.animation = 'toastOut 0.3s ease forwards';
      setTimeout(() => t.remove(), 300);
    }, duration);
  }
}


/* ═══════════════════════════════════════════════════════════
   UIController — wires everything together
   ═══════════════════════════════════════════════════════════ */
class UIController {
  constructor() {
    this.fm    = new FileManager();
    this.toast = new Toast('toast-container');

    // DOM refs
    this.dropZone      = document.getElementById('drop-zone');
    this.fileInput     = document.getElementById('file-input');
    this.fileList      = document.getElementById('file-list');
    this.fileListEmpty = document.getElementById('file-list-empty');
    this.separator     = document.getElementById('separator');
    this.previewWrap   = document.getElementById('preview-wrap');
    this.previewEmpty  = document.getElementById('preview-empty');
    this.previewContent= document.getElementById('preview-content');
    this.lineCount     = document.getElementById('line-count');
    this.statFiles     = document.getElementById('stat-files');
    this.statChars     = document.getElementById('stat-chars');
    this.statLines     = document.getElementById('stat-lines');
    this.btnDownload   = document.getElementById('btn-download');
    this.btnCopy       = document.getElementById('btn-copy');
    this.btnClear      = document.getElementById('btn-clear');

    this._dragSrcIndex = null;
    this._previewRaf   = null;

    this._bind();
    this.fm.onChange = () => this._render();
  }

  _bind() {
    // Drop zone — drag from OS file manager
    this.dropZone.addEventListener('dragenter', e => { e.preventDefault(); this.dropZone.classList.add('drag-over'); });
    this.dropZone.addEventListener('dragover',  e => { e.preventDefault(); this.dropZone.classList.add('drag-over'); });
    this.dropZone.addEventListener('dragleave', e => { if (!this.dropZone.contains(e.relatedTarget)) this.dropZone.classList.remove('drag-over'); });
    this.dropZone.addEventListener('drop', async e => {
      e.preventDefault();
      this.dropZone.classList.remove('drag-over');
      await this._handleFiles(e.dataTransfer.files);
    });

    // File input (click)
    this.fileInput.addEventListener('change', async () => {
      await this._handleFiles(this.fileInput.files);
      this.fileInput.value = '';
    });

    // Separator change
    this.separator.addEventListener('change', () => this._renderPreview());

    // Action buttons
    this.btnDownload.addEventListener('click', () => this._download());
    this.btnCopy.addEventListener('click', () => this._copy());
    this.btnClear.addEventListener('click', () => { this.fm.clear(); this.toast.show('All files cleared', 'info'); });
  }

  async _handleFiles(fileList) {
    if (!fileList || fileList.length === 0) return;
    const { accepted, rejected } = await this.fm.addFiles(fileList);
    if (accepted.length)  this.toast.show(`Added ${accepted.length} file${accepted.length > 1 ? 's' : ''}`, 'success');
    if (rejected.length)  this.toast.show(`Skipped: ${rejected.join(', ')}`, 'error', 4500);
  }

  _render() {
    this._renderList();
    this._renderStats();
    this._renderPreview();
    this._renderButtons();
  }

  _renderList() {
    const files = this.fm.files;
    this.fileListEmpty.style.display = files.length === 0 ? '' : 'none';
    this.fileList.innerHTML = '';

    files.forEach((entry, idx) => {
      const li = document.createElement('li');
      li.className = 'file-item';
      li.dataset.index = idx;
      li.draggable = true;
      li.innerHTML = `
        <span class="drag-handle" title="Drag to reorder">⠿</span>
        <span class="file-icon">📄</span>
        <div class="file-info">
          <div class="file-name" title="${entry.name}">${entry.name}</div>
          <div class="file-size">${this._fmt(entry.size)}</div>
        </div>
        <span class="file-order">#${idx + 1}</span>
        <button class="remove-btn" title="Remove" data-id="${entry.id}" aria-label="Remove ${entry.name}">✕</button>
      `;

      // Reorder by dragging list items
      li.addEventListener('dragstart', e => {
        this._dragSrcIndex = idx;
        li.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', idx);
      });
      li.addEventListener('dragend', () => {
        li.classList.remove('dragging');
        document.querySelectorAll('.file-item').forEach(el => el.classList.remove('drag-target'));
      });
      li.addEventListener('dragover', e => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        document.querySelectorAll('.file-item').forEach(el => el.classList.remove('drag-target'));
        li.classList.add('drag-target');
      });
      li.addEventListener('drop', e => {
        e.preventDefault();
        e.stopPropagation(); // don't bubble to the OS drop zone
        li.classList.remove('drag-target');
        if (this._dragSrcIndex !== null && this._dragSrcIndex !== idx) {
          this.fm.reorder(this._dragSrcIndex, idx);
        }
        this._dragSrcIndex = null;
      });

      // Remove button
      li.querySelector('.remove-btn').addEventListener('click', () => {
        this.fm.removeById(entry.id);
        this.toast.show(`Removed "${entry.name}"`, 'info', 2000);
      });

      this.fileList.appendChild(li);
    });
  }

  _renderStats() {
    const n = this.fm.count;
    this.statFiles.textContent = n;
    this.statChars.textContent = this._fmtNum(this.fm.totalChars());
    this.statLines.textContent = this._fmtNum(this.fm.totalLines());
  }

  _renderPreview() {
    // Debounce with rAF
    if (this._previewRaf) cancelAnimationFrame(this._previewRaf);
    this._previewRaf = requestAnimationFrame(() => {
      if (this.fm.count === 0) {
        this.previewWrap.style.display   = 'none';
        this.previewEmpty.style.display  = '';
        this.lineCount.textContent = '';
        return;
      }
      const combined = this.fm.combine(this.separator.value);
      this.previewWrap.style.display  = '';
      this.previewEmpty.style.display = 'none';
      this.previewContent.textContent = combined;
      const lines = combined.split('\n').length;
      this.lineCount.textContent = `${this._fmtNum(lines)} lines`;
    });
  }

  _renderButtons() {
    const has = this.fm.count > 0;
    this.btnDownload.disabled = !has;
    this.btnCopy.disabled     = !has;
    this.btnClear.disabled    = !has;
  }

  _download() {
    if (this.fm.count === 0) return;
    const content  = this.fm.combine(this.separator.value);
    const blob     = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url      = URL.createObjectURL(blob);
    const now      = new Date();
    const stamp    = `${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}_${String(now.getHours()).padStart(2,'0')}${String(now.getMinutes()).padStart(2,'0')}`;
    const a        = document.createElement('a');
    a.href         = url;
    a.download     = `combined_${stamp}.md`;
    a.click();
    URL.revokeObjectURL(url);
    this.toast.show('Download started!', 'success');
  }

  async _copy() {
    if (this.fm.count === 0) return;
    const combined = this.fm.combine(this.separator.value);
    try {
      await navigator.clipboard.writeText(combined);
      this.toast.show('Copied to clipboard!', 'success');
    } catch {
      this.toast.show('Copy failed — try selecting and copying manually', 'error');
    }
  }

  _fmt(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  }

  _fmtNum(n) { return n.toLocaleString(); }
}

/* ── Boot ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => new UIController());
