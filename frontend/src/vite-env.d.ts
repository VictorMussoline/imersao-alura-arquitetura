/// <reference types="vite/client" />

declare module 'page-flip' {
  export interface PageFlipSettings {
    width: number;
    height: number;
    size?: 'fixed' | 'stretch';
    minWidth?: number;
    maxWidth?: number;
    minHeight?: number;
    maxHeight?: number;
    drawShadow?: boolean;
    maxShadowOpacity?: number;
    showCover?: boolean;
    mobileScrollSupport?: boolean;
    useMouseEvents?: boolean;
    showPageCorners?: boolean;
    disableFlipByClick?: boolean;
    flippingTime?: number;
  }

  export class PageFlip {
    constructor(element: HTMLElement, config: PageFlipSettings);
    loadFromHTML(elements: NodeListOf<Element> | HTMLElement[]): void;
    startUserTouch(pos: { x: number; y: number }): void;
    userMove(pos: { x: number; y: number }, isTouch: boolean): void;
    userStop(pos: { x: number; y: number }, isTouch: boolean): void;
    getPageCount(): number;
    getCurrentPageIndex(): number;
    flipPrev(): void;
    flipNext(): void;
    on(eventName: string, callback: (e: { data: any }) => void): void;
  }
}
