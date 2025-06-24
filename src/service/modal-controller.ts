/* 
  Only 1 modal can be visible at a time.

  To `register` a Modal, it needs to implement:
  - open({ cb, onClose })
  - close({ cb })

  `cb` is called after the open/close is completed
  `onClose` is set-up at `open()` and called when modal closes (can be closed via a gesture, selection, etc)
*/

const REOPEN_TIMEOUT_MS = 400; // To have an smooth transition on close -> open
const AUTO_CLOSE_TIMEOUT_MS = 7000;

interface Props {
  visibleModalKey: null | string;
  refs: Record<string, any>;
  reopenTimeoutRef: null | NodeJS.Timeout;
  autoCloseTimeoutRef: null | NodeJS.Timeout;
  register: (key: string, ref: any) => void;
  open: (key: string, ...args: any) => void;
  hasRef: (key: string) => boolean;
  close: (ket: string, ...args: any) => void;
  openWithTimeout: (key: string, ...args: any) => void;
  autoClose: (key: string, ...args: any) => void;
  BOTTOM_SEARCH_SHEET: string;
  BOTTOM_BASE_SHEET: string;
  OTP_ERROR: string;
}

const ModalController: Props = {
  visibleModalKey: null,
  refs: {},
  reopenTimeoutRef: null,
  autoCloseTimeoutRef: null,

  register(key, ref) {
    this.refs[key] = ref;
  },

  open(key: string, ...args: any) {
    console.log('Open ');
    if (!this.hasRef(key)) {
      return;
    }

    const options = args[0] ?? {};
    const {autoClose} = options;
    console.log('options', options);

    if (this.visibleModalKey) {
      this.close(this.visibleModalKey, {
        cb: () => this.openWithTimeout(key, ...args),
      });
    } else {
      this.refs[key].open({
        ...options,
        cb: () => (this.visibleModalKey = key),
        onClose: () => {
          // Need to always reset the value when modal closes
          // can be closed by swipe, tap to dismiss, etc
          this.visibleModalKey = null;
        },
      });
      if (autoClose) {
        this.autoClose(key, ...args);
      }
    }
  },

  openWithTimeout(key, ...args) {
    if (this.reopenTimeoutRef) {
      clearTimeout(this.reopenTimeoutRef);
      this.reopenTimeoutRef = null;
    }
    this.reopenTimeoutRef = setTimeout(() => {
      this.open(key, ...args);
    }, REOPEN_TIMEOUT_MS);
  },

  close(key, ...args) {
    if (!this.hasRef(key)) {
      return;
    }

    const options = args[0] ?? {};
    this.refs[key].close(options);
    this.visibleModalKey = null;

    if (this.autoCloseTimeoutRef) {
      clearTimeout(this.autoCloseTimeoutRef);
    }
  },

  autoClose(key, ...args) {
    if (this.autoCloseTimeoutRef) {
      clearTimeout(this.autoCloseTimeoutRef);
    }
    this.autoCloseTimeoutRef = setTimeout(() => {
      this.close(key, ...args);
    }, AUTO_CLOSE_TIMEOUT_MS);
  },

  hasRef(key) {
    return !!this.refs[key];
  },

  // Add keys below
  BOTTOM_SEARCH_SHEET: 'bottom_search_sheet',
  BOTTOM_BASE_SHEET: 'bottom_base_sheet',
  OTP_ERROR: 'otp_error',
};

export {ModalController};
