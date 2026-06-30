// Copyright 2020 Jebbs. All rights reserved.
// Use of this source code is governed by the MIT
// license that can be found in the LICENSE file.

import { sketch } from "..";
import { TextFragment, getFragments, getFragmentsCount } from "./textFragment";

export enum TextBehaviour {
    autoWidth = 0,
    autoHeight = 1,
    fixedSize = 2,
}

declare module 'sketch/sketch' {
    namespace _Sketch {
        interface Text {
            isEmpty: boolean;
            textBehaviour: TextBehaviour;
            getFragments(): TextFragment[];
            getFragmentsCount(): number;
        }
    }
}

export function extendText() {
    let target = sketch.Text.prototype
    Object.defineProperty(target, "isEmpty", {
        get: function () {
            return this.sketchObject.isEmpty();
        }
    });
    Object.defineProperty(target, "textBehaviour", {
        get: function () {
            if (typeof this.sketchObject.textBehaviour === 'function') {
                let val = this.sketchObject.textBehaviour();
                return TextBehaviour[val];
            }
            return TextBehaviour.autoHeight;
        },
        set: function (val: TextBehaviour) {
            if (typeof this.sketchObject.setTextBehaviour === 'function') {
                return this.sketchObject.setTextBehaviour(val);
            }
            // Sketch 2026 removed the native textBehaviour setter. The label can
            // still be created; sizing is adjusted by the surrounding group.
            return undefined;
        }
    });
    target.getFragments = function () { return getFragments(this) };
    target.getFragmentsCount = function () { return getFragmentsCount(this) }
}