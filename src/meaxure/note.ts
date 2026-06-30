// Copyright 2020 Jebbs. All rights reserved.
// Use of this source code is governed by the MIT
// license that can be found in the LICENSE file.

import { localize } from "./common/language";
import { context } from "./common/context";
import { sketch } from "../sketch";
import { createLabel } from "./helpers/elements";

export function markNote() {
    let selection = context.selection;

    if (selection.length <= 0) {
        sketch.UI.message(localize("Select a text layer to mark!"));
        return false;
    }

    let marked = 0;
    for (let layer of selection.layers) {
        if (layer.type == sketch.Types.Text) {
            note(layer as Text);
            marked++;
        }
    }
    if (!marked) {
        sketch.UI.message(localize("Select a text layer to mark!"));
        return false;
    }
}
function note(target: Text) {
    let background = context.meaxureStyles.note.background;
    let foreground = context.meaxureStyles.note.foreground;
    let root = getMarkRoot(target);
    if (!root) return;

    let targetFrame = getFrameInRoot(target, root);
    let name = "#meaxure-note-" + target.id + "-" + new Date().getTime();
    let note = createLabel(target.text, {
        name: name,
        parent: root,
        foreground: foreground,
        background: background,
    })

    // Sketch 2026 can fail old align helpers when the selected text is nested.
    // Position the note directly in the root coordinate system as a fallback-safe path.
    note.frame.x = targetFrame.x;
    note.frame.y = targetFrame.y;
    if (note.frame.width > 100) note.frame.width = 100;
    if (note.frame.height > 100) note.frame.height = 100;
    try {
        target.remove();
    } catch (error) {
        target.hidden = true;
    }
}

function getMarkRoot(target: Text): any {
    let root: any = target.getParentArtboard && target.getParentArtboard();
    if (!root && target.getParentPage) root = target.getParentPage();
    if (!root) root = context.artboard || context.page;
    return root as Group;
}

function getFrameInRoot(target: Text, root: any): Rectangle {
    try {
        return target.frame.changeBasis({ from: target.parent as Group, to: root });
    } catch (error) {
        return target.frame;
    }
}
