window.__ModuleLoader__.load({
	id: "dsh-archived-sessions",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		/** Resolve one UI primitive across DSH core versions: 0.1.7 renamed the
		 * size-suffixed icon exports (…16/…14) to weight-suffixed ones
		 * (…Regular/…Medium), so every cell below accepts either name and falls back
		 * to a no-op component instead of crashing the whole slot. */
		const primitive = (legacy, current) => _deepseek_ai_dsh_client_ui_primitives[legacy] ?? _deepseek_ai_dsh_client_ui_primitives[current] ?? (() => null);
		/** The shipped menu-row primitive; a no-op when an older core lacks it. */
		const MenuRow = primitive("MenuItemButton", "MenuItemButton");
		//#region css
		const css = ".aRchv_root{flex-direction:column;gap:12px;display:flex}.aRchv_heading{color:var(--dsw-alias-label-primary);font-size:14px;font-weight:500;line-height:20px}.aRchv_toolbar{box-sizing:border-box;flex-wrap:wrap;align-items:center;gap:8px 12px;min-height:32px;display:flex}.aRchv_selectAll{color:var(--dsw-alias-label-secondary);cursor:pointer;align-items:center;gap:6px;font-size:13px;line-height:18px;display:inline-flex}.aRchv_selectAll input{cursor:pointer;accent-color:var(--dsw-accent-strong);width:14px;height:14px}.aRchv_count{color:var(--dsw-alias-label-tertiary);flex:1;min-width:max-content;font-size:12px;line-height:18px}.aRchv_list{flex-direction:column;gap:2px;max-height:min(480px,60vh);display:flex;overflow:auto}.aRchv_row{box-sizing:border-box;cursor:pointer;height:34px;color:var(--dsw-alias-label-primary);user-select:none;border-radius:8px;align-items:center;gap:8px;padding:0 8px;display:flex}.aRchv_row:hover{background:var(--dsw-alias-interactive-bg-hover)}.aRchv_rowSelected{background:var(--dsw-alias-interactive-bg-hover);box-shadow:inset 3px 0 0 var(--dsw-accent-strong);outline:1px solid var(--dsw-alias-border-l2);outline-offset:-1px}.aRchv_subagentRow{padding-left:20px;border-left:2px solid var(--dsw-alias-border-l2);margin-left:9px;border-radius:0 8px 8px 0}.aRchv_check{width:16px;height:20px;color:var(--dsw-alias-label-tertiary);flex:none;justify-content:center;align-items:center;display:inline-flex}.aRchv_checkCurrent{width:auto;height:auto;flex:none;justify-content:flex-start;align-items:center;display:inline-flex}.aRchv_checkbox{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);width:14px;height:14px;border-radius:4px;justify-content:center;align-items:center;display:inline-flex}.aRchv_checkboxChecked{background:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-label-primary);color:var(--dsw-alias-label-primary-inverted)}.aRchv_title{text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:1;font-size:13px;line-height:18px;overflow:hidden}.aRchv_time{color:var(--dsw-alias-label-tertiary);flex:none;font-size:12px;line-height:17px}.aRchv_current{color:var(--dsw-alias-label-tertiary);cursor:not-allowed}.aRchv_currentBadge{color:var(--dsw-alias-label-tertiary);border:1px solid var(--dsw-alias-border-l2);border-radius:6px;padding:1px 6px;font-size:11px;line-height:16px;white-space:nowrap}.aRchv_subagentBadge{color:var(--dsw-accent-strong);border:1px solid var(--dsw-accent-strong);border-radius:6px;padding:1px 6px;font-size:11px;line-height:16px;white-space:nowrap;flex:none}.aRchv_toggleSlot{box-sizing:border-box;width:20px;height:20px;flex:none;justify-content:center;align-items:center;display:inline-flex}.aRchv_subagentToggle{cursor:pointer;color:var(--dsw-alias-label-tertiary);background:0 0;border:none;border-radius:50%;width:20px;height:20px;flex:none;justify-content:center;align-items:center;padding:0;display:inline-flex;transition:transform .15s var(--ds-ease-in-out)}.aRchv_subagentToggle:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}.aRchv_subagentToggleOpen{transform:rotate(90deg)}.aRchv_headerDelete.aRchv_headerDelete{box-sizing:border-box;width:28px;height:28px;color:var(--dsw-alias-state-error-secondary);cursor:pointer;background:0 0;border:none;border-radius:28px;justify-content:center;align-items:center;padding:6px;display:inline-flex;transition:color .15s var(--ds-ease-in-out),background .15s var(--ds-ease-in-out)}.aRchv_headerDelete.aRchv_headerDelete:hover,.aRchv_headerDelete.aRchv_headerDelete:focus-visible{background:var(--dsw-alias-interactive-bg-hover-danger);color:var(--dsw-alias-state-error-primary)}.aRchv_empty{color:var(--dsw-alias-label-tertiary);padding:18px 8px;font-size:13px;line-height:18px}.aRchv_error{color:var(--dsw-alias-state-error-primary);margin-top:4px;font-size:12px;line-height:18px}.aRchv_notice{color:var(--dsw-alias-state-success-primary,var(--dsw-alias-label-secondary));margin-top:4px;font-size:12px;line-height:18px}.aRchv_hint{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}.aRchv_chevron{cursor:pointer;color:var(--dsw-alias-label-tertiary);background:0 0;border:none;border-radius:50%;width:20px;height:20px;flex:none;justify-content:center;align-items:center;padding:0;display:inline-flex;transition:transform .15s var(--ds-ease-in-out)}.aRchv_chevron:hover{background:var(--dsw-alias-interactive-bg-hover)}.aRchv_chevronOpen{transform:rotate(90deg)}.aRchv_details{box-sizing:border-box;min-width:0;max-width:100%;border-left:2px solid var(--dsw-alias-border-l2);margin:2px 0 6px 7px;padding:8px 10px 10px 12px;border-radius:0 8px 8px 0;background:var(--dsw-alias-bg-layer-1)}.aRchv_detailBody{flex-direction:column;gap:8px;display:flex}.aRchv_detailGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 18px;display:grid}.aRchv_detailItem{justify-content:space-between;align-items:center;gap:12px;font-size:12px;line-height:18px;display:flex}.aRchv_detailLabel{color:var(--dsw-alias-label-tertiary);flex:none;font-size:12px;line-height:18px}.aRchv_detailSection{color:var(--dsw-alias-label-secondary);margin-top:4px;font-size:12px;font-weight:500;line-height:18px}.aRchv_chips{flex-wrap:wrap;gap:4px;display:flex}.aRchv_chip{color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-interactive-bg-hover);border-radius:6px;padding:2px 8px;font-size:11px;line-height:16px}.aRchv_fetchList{flex-direction:column;gap:2px;display:flex}.aRchv_fetchRow{color:var(--dsw-alias-label-secondary);align-items:baseline;gap:8px;font-size:12px;line-height:18px;display:flex}.aRchv_fetchTool{color:var(--dsw-alias-label-primary);flex:none;font-size:11px;line-height:16px}.aRchv_fetchQuery{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.aRchv_lineageRow{color:var(--dsw-alias-label-secondary);justify-content:space-between;align-items:center;gap:12px;font-size:12px;line-height:18px;display:flex}.aRchv_fileFooter{box-sizing:border-box;align-items:center;gap:10px;min-height:28px;display:flex}.aRchv_tabs{box-sizing:border-box;gap:2px;border-bottom:1px solid var(--dsw-alias-border-l2);display:flex}.aRchv_tab{cursor:pointer;color:var(--dsw-alias-label-secondary);background:0 0;border:none;border-bottom:2px solid transparent;border-radius:8px 8px 0 0;padding:6px 12px;font-size:13px;line-height:18px;transition:color .15s var(--ds-ease-in-out),border-color .15s var(--ds-ease-in-out)}.aRchv_tab:hover{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}.aRchv_tabActive{color:var(--dsw-accent-strong);border-bottom-color:var(--dsw-accent-strong)}.aRchv_tabActive:hover{color:var(--dsw-accent-strong);background:0 0}.aRchv_viewBar{box-sizing:border-box;align-items:center;gap:12px;min-height:28px;display:flex}.aRchv_viewSwitch{box-sizing:border-box;gap:2px;background:var(--dsw-alias-interactive-bg-hover);border-radius:8px;padding:2px;display:inline-flex}.aRchv_viewSwitchItem{cursor:pointer;color:var(--dsw-alias-label-secondary);background:0 0;border:none;border-radius:6px;padding:3px 10px;font-size:12px;line-height:18px}.aRchv_viewSwitchItem:hover{color:var(--dsw-alias-label-primary)}.aRchv_viewSwitchItemActive{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);box-shadow:0 1px 2px rgba(0,0,0,.12)}.aRchv_groupHeader{box-sizing:border-box;align-items:center;gap:6px;min-height:28px;margin-top:6px;padding:0 8px;display:flex;width:100%;border:none;background:0 0;color:inherit;font:inherit;text-align:left;cursor:pointer;border-radius:var(--dsw-radius-xs)}.aRchv_groupHeader:hover{background:var(--dsw-alias-interactive-bg-hover)}.aRchv_groupActions{display:inline-flex;align-items:center;gap:2px;flex:none}.aRchv_groupSelect{display:inline-flex;align-items:center;gap:4px;border:none;background:0 0;color:var(--dsw-alias-label-tertiary);font-size:11px;line-height:16px;padding:2px 5px;border-radius:4px;cursor:pointer;white-space:nowrap;user-select:none}.aRchv_groupSelect:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}.aRchv_groupSelect:focus-visible{outline:1px solid var(--dsw-alias-border-l2);outline-offset:1px}.aRchv_groupCaret{flex:none;color:var(--dsw-alias-label-tertiary);display:inline-flex;align-items:center}.aRchv_dangerButton.aRchv_dangerButton:not(:disabled){color:var(--dsw-alias-state-error-primary)}.aRchv_dangerButton.aRchv_dangerButton:hover:not(:disabled),.aRchv_dangerButton.aRchv_dangerButton:focus-visible:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger);color:var(--dsw-alias-state-error-primary)}.aRchv_settingsStatus{color:var(--dsw-alias-label-tertiary);margin-top:2px;font-size:11px;line-height:16px}.aRchv_settingsStatusError{color:var(--dsw-alias-state-error-primary)}.aRchv_settingsStatusOk{color:var(--dsw-alias-state-success-primary)}.aRchv_groupHeader:first-child{margin-top:0}.aRchv_groupTitle{color:var(--dsw-alias-label-secondary);flex:1;font-size:12px;font-weight:500;line-height:18px}.aRchv_groupCount{color:var(--dsw-alias-label-tertiary);flex:none;font-size:11px;line-height:16px;width:8em;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}.aRchv_search{box-sizing:border-box;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:8px;padding:4px 10px;flex:1;min-width:120px;font-size:13px;line-height:18px;outline:none}.aRchv_search:focus{border-color:var(--dsw-accent-strong)}.aRchv_search::placeholder{color:var(--dsw-alias-label-tertiary)}.aRchv_rowDelete.aRchv_rowDelete{box-sizing:border-box;width:16px;height:16px;color:var(--dsw-alias-state-error-secondary);cursor:pointer;background:0 0;border:none;border-radius:var(--dsw-radius-xs);flex:none;justify-content:center;align-items:center;padding:0;display:inline-flex;transition:color .15s var(--ds-ease-in-out),background .15s var(--ds-ease-in-out)}.aRchv_rowDelete.aRchv_rowDelete:hover{color:var(--dsw-alias-state-error-primary);background:var(--dsw-alias-interactive-bg-hover-danger)}.aRchv_rowDelete.aRchv_rowDelete:focus-visible{color:var(--dsw-alias-state-error-primary);background:var(--dsw-alias-interactive-bg-hover-danger);outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:-2px}.aRchv_settings{flex-direction:column;gap:12px;display:flex;padding-top:4px}.aRchv_rootSettings>:not(.aRchv_heading):not(.aRchv_tabs):not(.aRchv_settings){display:none}.aRchv_settingsTitle{color:var(--dsw-alias-label-primary);font-size:13px;font-weight:500;line-height:18px}.aRchv_settingsHint{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}.aRchv_settingsRow{cursor:pointer;align-items:flex-start;gap:8px;display:flex}.aRchv_settingsRow input{cursor:pointer;accent-color:var(--dsw-accent-strong);width:14px;height:14px;margin:2px 0 0}.aRchv_settingsRowText{flex-direction:column;gap:2px;display:flex}.aRchv_settingsRowLabel{color:var(--dsw-alias-label-primary);font-size:13px;line-height:18px}.aRchv_settingsRowHint{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px}.aRchv_deleteOption{box-sizing:border-box;display:flex;align-items:center;flex-wrap:wrap;gap:6px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:8px;padding:4px 8px;cursor:pointer;transition:color .15s var(--ds-ease-in-out),background .15s var(--ds-ease-in-out),border-color .15s var(--ds-ease-in-out)}.aRchv_deleteOption:hover{background:var(--dsw-alias-interactive-bg-hover)}.aRchv_deleteOptionOn{border-color:var(--dsw-accent-strong);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}.aRchv_deleteOptionOn .aRchv_deleteOptionCount{color:var(--dsw-alias-label-primary);background:var(--dsw-alias-interactive-bg-hover)}.aRchv_deleteOptionWarn{border-color:var(--dsw-alias-state-error-secondary);background:var(--dsw-alias-interactive-bg-hover-danger);color:var(--dsw-alias-label-primary)}.aRchv_deleteOptionWarn .aRchv_deleteOptionCount{color:var(--dsw-alias-state-error-primary);background:var(--dsw-alias-interactive-bg-hover-danger)}.aRchv_deleteOptionHint{flex:0 0 100%;color:var(--dsw-alias-state-error-primary);font-size:11px;line-height:16px}.aRchv_deleteOptionOff{color:var(--dsw-alias-label-tertiary);background:0 0;border-style:dashed;cursor:not-allowed;opacity:.65}.aRchv_deleteOptionOff:hover{background:0 0}.aRchv_deleteOptionLabel{display:inline-flex;align-items:center;gap:6px;min-width:0;cursor:inherit}.aRchv_deleteOptionText{color:inherit}.aRchv_deleteOptionCount{flex:none;color:var(--dsw-alias-label-tertiary);background:var(--dsw-alias-interactive-bg-hover);border-radius:6px;padding:0 6px;font-size:11px;line-height:16px;font-variant-numeric:tabular-nums}.aRchv_deleteOption input[type=checkbox]{cursor:pointer;accent-color:var(--dsw-alias-state-error-primary);width:14px;height:14px;margin:0}.aRchv_deleteOption[data-delete-option=subagents]:not(.aRchv_deleteOptionOff) input[type=checkbox]{accent-color:var(--dsw-accent-strong)}.aRchv_deleteOptionOff input[type=checkbox]{cursor:not-allowed;accent-color:var(--dsw-alias-border-l2)}.aRchv_deleteOptionDetail{border:none;background:0 0;padding:0;cursor:pointer;display:inline-flex;align-items:center;color:var(--dsw-alias-label-tertiary)}.aRchv_deleteOptionDetail:hover{color:var(--dsw-alias-label-primary)}.aRchv_settingsSection{display:flex;flex-direction:column;gap:8px;border-top:1px solid var(--dsw-alias-border-l2);padding-top:10px}.aRchv_pathText{display:block;flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.aRchv_ctxMenu{position:fixed;z-index:2000;box-sizing:border-box;min-width:176px;max-width:280px;padding:4px;display:flex;flex-direction:column;gap:2px;background:var(--dsw-alias-bg-layer-2,#fff);border:1px solid var(--dsw-alias-border-l2,rgba(0,0,0,.12));border-radius:10px;box-shadow:var(--dsw-elevation-prominent,0 8px 24px rgba(0,0,0,.18))}.aRchv_ctxItem{display:block;width:100%;box-sizing:border-box;border:none;background:transparent;border-radius:6px;padding:6px 10px;font:inherit;font-size:12px;line-height:18px;color:var(--dsw-alias-label-primary);text-align:left;white-space:nowrap;cursor:pointer}.aRchv_ctxItem:hover:not(:disabled),.aRchv_ctxItem:focus-visible{background:var(--dsw-alias-interactive-bg-hover);outline:none}.aRchv_ctxItem:disabled{opacity:.55;cursor:default}";
		const tagId = "dsh-archived-sessions/ArchivedSessions.module.css";
		// 每次加载都重新投放样式：热更新后旧 <style> 还挂在 head 上，"只插一次"的写法会让
		// 新 CSS 永远不生效（改颜色这类改动看着就像没做）。
		if (typeof document !== "undefined") {
			const selector = "style[data-plugin-css=" + JSON.stringify(tagId) + "]";
			for (const stale of document.querySelectorAll(selector)) stale.remove();
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-archived-sessions";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		const pcss = {
			"root": "aRchv_root", "heading": "aRchv_heading", "toolbar": "aRchv_toolbar", "selectAll": "aRchv_selectAll",
			"count": "aRchv_count", "list": "aRchv_list", "row": "aRchv_row", "rowSelected": "aRchv_rowSelected",
			"check": "aRchv_check", "checkCurrent": "aRchv_checkCurrent", "checkbox": "aRchv_checkbox", "checkboxChecked": "aRchv_checkboxChecked",
			"title": "aRchv_title", "time": "aRchv_time", "current": "aRchv_current", "currentBadge": "aRchv_currentBadge",
			"empty": "aRchv_empty", "error": "aRchv_error", "notice": "aRchv_notice", "hint": "aRchv_hint", "chevron": "aRchv_chevron",
			"chevronOpen": "aRchv_chevronOpen", "details": "aRchv_details", "detailBody": "aRchv_detailBody",
			"detailGrid": "aRchv_detailGrid", "detailItem": "aRchv_detailItem", "detailLabel": "aRchv_detailLabel",
			"detailSection": "aRchv_detailSection", "chips": "aRchv_chips", "chip": "aRchv_chip",
			"fetchList": "aRchv_fetchList", "fetchRow": "aRchv_fetchRow", "fetchTool": "aRchv_fetchTool",
			"fetchQuery": "aRchv_fetchQuery", "lineageRow": "aRchv_lineageRow", "fileFooter": "aRchv_fileFooter",
			"tabs": "aRchv_tabs", "tab": "aRchv_tab", "tabActive": "aRchv_tabActive",
			"viewBar": "aRchv_viewBar", "viewSwitch": "aRchv_viewSwitch", "viewSwitchItem": "aRchv_viewSwitchItem", "viewSwitchItemActive": "aRchv_viewSwitchItemActive",
			"search": "aRchv_search",
			"pathText": "aRchv_pathText", "ctxMenu": "aRchv_ctxMenu", "ctxItem": "aRchv_ctxItem",
			"groupHeader": "aRchv_groupHeader", "groupTitle": "aRchv_groupTitle", "groupCount": "aRchv_groupCount", "groupCaret": "aRchv_groupCaret", "groupHeaderRow": "aRchv_groupHeaderRow", "groupActions": "aRchv_groupActions", "groupSelect": "aRchv_groupSelect", "dangerButton": "aRchv_dangerButton",
			"subagentBadge": "aRchv_subagentBadge", "subagentRow": "aRchv_subagentRow", "toggleSlot": "aRchv_toggleSlot",
			"subagentToggle": "aRchv_subagentToggle", "subagentToggleOpen": "aRchv_subagentToggleOpen",
			"headerDelete": "aRchv_headerDelete", "rowDelete": "aRchv_rowDelete", "rootSettings": "aRchv_rootSettings", "settings": "aRchv_settings", "settingsTitle": "aRchv_settingsTitle", "settingsHint": "aRchv_settingsHint", "settingsRow": "aRchv_settingsRow", "settingsRowText": "aRchv_settingsRowText", "settingsRowLabel": "aRchv_settingsRowLabel", "settingsRowHint": "aRchv_settingsRowHint", "settingsStatus": "aRchv_settingsStatus", "settingsStatusError": "aRchv_settingsStatusError", "settingsStatusOk": "aRchv_settingsStatusOk", "settingsSection": "aRchv_settingsSection", "deleteOption": "aRchv_deleteOption", "deleteOptionOn": "aRchv_deleteOptionOn", "deleteOptionOff": "aRchv_deleteOptionOff", "deleteOptionLabel": "aRchv_deleteOptionLabel", "deleteOptionText": "aRchv_deleteOptionText", "deleteOptionCount": "aRchv_deleteOptionCount", "deleteOptionDetail": "aRchv_deleteOptionDetail", "deleteOptionWarn": "aRchv_deleteOptionWarn", "deleteOptionHint": "aRchv_deleteOptionHint"
		};
		//#endregion
		//#region locales
		const zh = {
			"nav": "会话管理",
			"title": "会话管理",
			"tab.all": "所有对话",
			"tab.archived": "归档会话",
			"tab.settings": "设置",
			"settings.title": "删除入口",
			"settings.hint": "选择在哪些位置显示删除按钮（默认只开侧边栏行内按钮）。改动立即生效，并保存到插件配置。",
			"settings.saved": "已保存",
			"settings.saving": "正在保存…",
			"settings.unavailable": "无法读写插件配置，更改只在本次运行内有效。",
			"settings.saveRefused": "保存插件配置失败。",
			"settings.deleteInHeader": "会话头部的删除按钮",
			"settings.deleteInHeaderHint": "打开对话后，标题栏右侧的垃圾桶图标",
			"settings.deleteInSidebar": "侧边栏会话行的删除按钮",
			"settings.deleteInSidebarHint": "左侧工作区列表里，悬停会话行时「…」右边的垃圾桶图标",
			"settings.deleteInMenu": "「…」菜单里的删除项",
			"settings.deleteInMenuHint": "侧边栏会话行「…」下拉菜单中的「删除会话」",
			"empty": "没有可显示的会话",
			"emptyAll": "没有未归档的对话",
			"emptyArchived": "没有归档的会话",
			"selectAll": "全选",
			"selected": "已选 {n} 项",
			"delete": "删除选中",
			"deleteConfirm": "删除",
			"deleting": "正在删除…",
			"archive": "移动到归档",
			"archiving": "正在归档…",
			"unarchive": "移出归档",
			"unarchiving": "正在移出…",
			"view.workspace": "按工作区",
			"view.flat": "单列表",
			"searchPlaceholder": "搜索会话…",
			"group.ungrouped": "未分组",
			"group.sessions": "{n} 个会话",
			"group.selectAll": "全选",
			"group.clearAll": "取消全选",
			"group.expand": "展开分组",
			"group.collapse": "折叠分组",
			"batchResult": "成功 {ok} 项，失败 {fail} 项",
			"archiveConfirm": "确认将 {n} 个会话移动到归档？它们将从所有对话中隐藏，但记录不会删除。",
			"openFolder": "打开记录文件夹",
			"openFolderHint": "在文件管理器中打开所选会话的记录文件夹",
			"confirm": "确认删除 {n} 个会话？",
			"confirmNote": "会话记录将被永久删除，此操作不可恢复。",
			"deleteCascade": "删除其下子对话（子代理）",
			"deleteFiles": "删除所有下载文件/产出文件",
			"deleteDetail": "详情",
			"deleteDetailHint": "点详情可查看并勾选具体删除项",
			"deleteDetailSubagents": "将删除的子对话",
			"deleteDetailFiles": "将删除的下载/产出文件",
			"deleteDetailFilesNote": "不会显示修改文件信息，只显示下载/产出文件",
			"deleteDetailNone": "无",
			"current": "当前会话",
			"currentHint": "当前打开的会话不能删除，请先切换到其他会话",
			"subagent": "子代理",
			"subagentExpand": "展开子代理",
			"subagentCollapse": "收起子代理",
			"subagentOrphan": "父会话「{n}」不在当前列表",
			"details": "详情",
			"detailsLoading": "正在加载详情…",
			"activity": "活动统计",
			"loading": "正在加载…",
			"retry": "重试",
			"size": "占用空间",
			"updated": "最后更新",
			"turns": "轮次",
			"steps": "步骤",
			"userMessages": "用户消息",
			"assistantMessages": "回复消息",
			"toolCalls": "工具调用",
			"attachments": "附件",
			"tools": "工具使用",
			"fetches": "网络获取 / 下载",
			"noFetches": "无网络获取记录",
			"lineage": "关联对话",
			"parent": "父会话",
			"children": "子会话（分叉）",
			"subagents": "子代理会话",
			"recalledBy": "被其他对话查看/召回",
			"noRecalls": "暂无其他对话查看过本对话",
			"files": "下载 / 产出文件",
			"noFiles": "该对话没有产出文件",
			"fileDelete": "删除选中文件",
			"fileDeleteConfirm": "确认删除选中的 {n} 个文件？文件将被永久删除，此操作不可恢复。",
			"fileDeleteDone": "已删除 {n} 个文件",
			"fileDeleting": "正在删除文件…",
			"count": "{n} 个",
			"none": "无",
			"na": "—",
			"time.now": "刚刚",
			"time.minutes": "{n}分钟",
			"time.hours": "{n}小时",
			"time.days": "{n}天",
			"time.months": "{n}个月",
			"time.years": "{n}年",
			"close": "关闭",
			"cancel": "取消",
			"headerDelete": "删除会话",
			"headerDeleteHint": "删除此会话（记录将被永久删除，无法恢复）",
			"headerDeleteConfirm": "确认删除此会话？其记录将被永久删除，此操作不可恢复。",
			"showPaths": "显示路径",
			"ctxOpenLocation": "打开所在目录",
			"ctxCopyFullPath": "复制完整路径",
			"pathCopied": "已复制完整路径",
			"pathCopyFailed": "复制失败，请重试",
			"pathOpening": "正在打开…",
			"pathOpenFailed": "无法打开所在目录",
			"settings.memoryTitle": "删除确认弹窗",
			"settings.memoryHint": "弹窗里的两项选项会显示可删除数量；没有对应内容时自动置灰。",
			"settings.rememberDeleteOptions": "记住上次的选项",
			"settings.rememberDeleteOptionsHint": "开启后，每次打开删除确认弹窗都会沿用上次对「删除子对话」「删除产出文件」的勾选",
			"optionCount": "（{n}）",
			"optionEmpty": "没有可删除的内容",
			"deleteWarnSubagents": "有 {n} 个子对话未勾选，删除父会话后它们会保留为孤儿子会话",
			"scanIncomplete": "有 {n} 个会话的详情读取失败，文件/子对话计数可能偏小"
		};
		const en = {
			"nav": "Session manager",
			"title": "Session manager",
			"tab.all": "All conversations",
			"tab.archived": "Archived",
			"tab.settings": "Settings",
			"settings.title": "Delete entry points",
			"settings.hint": "Choose where the delete button appears (only the sidebar row button is on by default). Changes apply immediately and are saved to the plugin config.",
			"settings.saved": "Saved",
			"settings.saving": "Saving…",
			"settings.unavailable": "The plugin config could not be read or written; changes last only for this run.",
			"settings.saveRefused": "Saving the plugin config failed.",
			"settings.deleteInHeader": "Delete button in the Session header",
			"settings.deleteInHeaderHint": "The trash icon at the right of the title bar once a conversation is open",
			"settings.deleteInSidebar": "Delete button on sidebar Session rows",
			"settings.deleteInSidebarHint": "The trash icon right of the \"…\" trigger when hovering a row in the left workspace list",
			"settings.deleteInMenu": "Delete item inside the \u2026 menu",
			"settings.deleteInMenuHint": "The Delete session row inside a sidebar Session row\u2019s \u2026 menu",
			"empty": "No sessions to show",
			"emptyAll": "No active conversations",
			"emptyArchived": "No archived sessions",
			"selectAll": "Select all",
			"selected": "{n} selected",
			"delete": "Delete selected",
			"deleteConfirm": "Delete",
			"deleting": "Deleting…",
			"archive": "Archive",
			"archiving": "Archiving…",
			"unarchive": "Unarchive",
			"unarchiving": "Unarchiving…",
			"view.workspace": "By workspace",
			"view.flat": "Flat list",
			"searchPlaceholder": "Search sessions…",
			"group.ungrouped": "Ungrouped",
			"group.sessions": "{n} sessions",
			"group.selectAll": "Select all",
			"group.clearAll": "Clear selection",
			"group.expand": "Expand group",
			"group.collapse": "Collapse group",
			"batchResult": "{ok} succeeded, {fail} failed",
			"archiveConfirm": "Move {n} session(s) to archive? They will be hidden from all conversations, but their records are kept.",
			"openFolder": "Open record folder",
			"openFolderHint": "Open the selected session's record folder in your file manager",
			"confirm": "Delete {n} session(s)?",
			"confirmNote": "Session logs will be permanently removed. This cannot be undone.",
			"deleteCascade": "Delete their sub-conversations (subagents)",
			"deleteFiles": "Delete all downloaded/produced files",
			"deleteDetail": "Details",
			"deleteDetailHint": "Open details to view and select specific items",
			"deleteDetailSubagents": "Sub-conversations to delete",
			"deleteDetailFiles": "Downloaded/produced files to delete",
			"deleteDetailFilesNote": "Only downloaded/produced files are listed (edit/write info is not shown)",
			"deleteDetailNone": "None",
			"current": "Current",
			"currentHint": "The current session cannot be deleted. Switch to another session first.",
			"subagent": "subagent",
			"subagentExpand": "Expand subagents",
			"subagentCollapse": "Collapse subagents",
			"subagentOrphan": "Parent conversation \"{n}\" is not in this list",
			"details": "Details",
			"detailsLoading": "Loading details…",
			"activity": "Activity",
			"loading": "Loading…",
			"retry": "Retry",
			"size": "Size on disk",
			"updated": "Last updated",
			"turns": "Turns",
			"steps": "Steps",
			"userMessages": "User messages",
			"assistantMessages": "Replies",
			"toolCalls": "Tool calls",
			"attachments": "Attachments",
			"tools": "Tool usage",
			"fetches": "Web fetches / downloads",
			"noFetches": "No web fetches",
			"lineage": "Related conversations",
			"parent": "Parent",
			"children": "Children (forks)",
			"subagents": "Subagent sessions",
			"recalledBy": "Viewed / recalled by",
			"noRecalls": "No other conversations recalled this one",
			"files": "Downloads / produced files",
			"noFiles": "This conversation produced no files",
			"fileDelete": "Delete selected files",
			"fileDeleteConfirm": "Delete {n} selected file(s)? Files will be permanently removed. This cannot be undone.",
			"fileDeleteDone": "Deleted {n} file(s)",
			"fileDeleting": "Deleting files…",
			"count": "{n}",
			"none": "None",
			"na": "—",
			"time.now": "now",
			"time.minutes": "{n}min",
			"time.hours": "{n}h",
			"time.days": "{n}d",
			"time.months": "{n}mo",
			"time.years": "{n}y",
			"close": "Close",
			"cancel": "Cancel",
			"headerDelete": "Delete session",
			"headerDeleteHint": "Delete this session (its logs will be permanently removed)",
			"headerDeleteConfirm": "Delete this session? Its logs will be permanently removed. This cannot be undone.",
			"showPaths": "Show paths",
			"ctxOpenLocation": "Open containing folder",
			"ctxCopyFullPath": "Copy full path",
			"pathCopied": "Full path copied",
			"pathCopyFailed": "Copy failed, please retry",
			"pathOpening": "Opening…",
			"pathOpenFailed": "Could not open the containing folder",
			"settings.memoryTitle": "Delete confirmation dialog",
			"settings.memoryHint": "Both options show how much can be deleted; an option with nothing to delete is greyed out.",
			"settings.rememberDeleteOptions": "Remember the last choice",
			"settings.rememberDeleteOptionsHint": "When on, every delete dialog reuses your last sub-conversation / produced-file choices",
			"optionCount": "({n})",
			"optionEmpty": "nothing to delete",
			"deleteWarnSubagents": "{n} sub-conversation(s) are left unchecked; deleting the parent keeps them as orphan subagent sessions",
			"scanIncomplete": "{n} session detail read(s) failed; file/sub-conversation counts may be short"
		};
		//#endregion
		const NS = "archived-sessions";
		// configForms is bound optionally at runtime (ctx.inject) so disabling the
		// sibling ui-settings plugin does not block this whole plugin from loading.
		const inject = ["slots", "locale", "sessions", "workspaces"];
		/** 已成功删除、但客户端 store 仍可能保留的会话 id。存进 sessionStorage：
		 * 插件热重载/页面刷新不会丢，关闭标签页或重启 DSH 自动清空（正是要的
		 * 生命周期）。DSH 客户端对 subagent 的 removal 只把 summary 改成「已停止」
		 * 而不是移除，行要等下一次 session/list 基线才消失；若那次刷新复用了删除前
		 * 的在飞请求（refresh 是单飞的），幽灵行会一直留到重启。删除成功后在此登记，
		 * 列表立即过滤掉它们。 */
		const DELETED_IDS_KEY = "dsh-archived-sessions/deleted-ids";
		function deletedIdStorage() {
			try {
				return globalThis.sessionStorage ?? (typeof window === "undefined" ? void 0 : window.sessionStorage) ?? null;
			} catch {
				return null;
			}
		}
		function loadDeletedSessionIds() {
			const set = new Set();
			try {
				const raw = deletedIdStorage()?.getItem(DELETED_IDS_KEY);
				if (typeof raw === "string" && raw !== "") {
					for (const id of JSON.parse(raw)) if (typeof id === "string" && id !== "") set.add(id);
				}
			} catch { /* 存储不可用或内容损坏：当作空集 */ }
			return set;
		}
		const deletedSessionIds = loadDeletedSessionIds();
		/** 名单版本号：宿主拉回新 id 时递增，让列表重渲染（不是 React state）。 */
		let deletedIdsVersion = 0;
		const deletedIdListeners = new Set();
		function subscribeDeletedIds(listener) {
			deletedIdListeners.add(listener);
			return () => { deletedIdListeners.delete(listener); };
		}
		function getDeletedIdsVersion() { return deletedIdsVersion; }
		function persistDeletedSessionIds() {
			try {
				deletedIdStorage()?.setItem(DELETED_IDS_KEY, JSON.stringify([...deletedSessionIds]));
			} catch { /* 存储不可用：本次页面内仍然过滤 */ }
		}
		/** 登记一批「宿主已确认删除」的 id，写回 sessionStorage 并通知列表重渲染。 */
		function markDeletedSessionIds(ids) {
			let changed = false;
			for (const id of ids) {
				if (typeof id !== "string" || id === "" || deletedSessionIds.has(id)) continue;
				deletedSessionIds.add(id);
				changed = true;
			}
			if (!changed) return;
			persistDeletedSessionIds();
			deletedIdsVersion += 1;
			for (const listener of [...deletedIdListeners]) listener();
		}
		/** 从宿主拉「本进程已删除」名单（跨标签页、跨刷新的权威名单；
		 * 旧宿主没有这个接口时静默跳过，继续用本地 sessionStorage 回退）。 */
		async function syncDeletedSessionIdsFromHost() {
			try {
				const value = await api("deleted-ids", {});
				if (Array.isArray(value?.ids)) markDeletedSessionIds(value.ids);
			} catch { /* 旧宿主 / 接口不可用 */ }
		}
		/** 删除后的基线追赶：会话列表的 refresh 是单飞的，返回值可能来自删除前
		 * 就已在飞的请求；等一小会儿再拉一次，才是删除之后的基线。第一次失败也
		 * 要继续第二次（第二次的错误交给调用方）。 */
		async function refreshAfterDelete(refresh) {
			try { await refresh(); } catch { /* 第二次刷新是真正的追赶 */ }
			await new Promise((resolveWait) => setTimeout(resolveWait, 120));
			await refresh();
		}
		/** 单会话删除入口的收尾刷新：第一次立刻等（让行消失），第二次放到后台，
		 * 不拖慢确认弹窗关闭。 */
		function scheduleSettleRefresh(ctx) {
			setTimeout(() => {
				Promise.resolve(refreshClientCatalogues(ctx)).catch(() => { /* best-effort */ });
			}, 120);
		}
		/** 主视图当前显示的会话 id（0.2.x 用 retainedBy.mainView 判定；旧核回退 sessions.current）。 */
		function mainViewSessionId(ctx) {
			try {
				const rows = ctx.sessions?.list?.getSnapshot?.()?.byId ?? {};
				const found = Object.values(rows).find((row) => ((row?.retainedBy?.mainView) ?? 0) > 0);
				return found?.sessionId ?? found?.id ?? ctx.sessions?.current;
			} catch {
				return void 0;
			}
		}
		/** 会话 id 归一（有的地方带 `session-` 前缀、有的是纯 uuid），比较一律经它。 */
		function normSessionId(id) {
			return typeof id === "string" && id.startsWith("session-") ? id.slice("session-".length) : id;
		}
		/** 两个会话 id 是否指向同一个会话（忽略 `session-` 前缀差异）。 */
		function sameSessionId(left, right) {
			return typeof left === "string" && typeof right === "string" && normSessionId(left) === normSessionId(right);
		}
		/** 会话所属工作区 id（未分组时为 undefined）。 */
		function workspaceIdOf(ctx, sessionId) {
			try {
				const items = ctx.workspaces?.list?.getSnapshot?.()?.items ?? [];
				return items.find((item) => (item.sessionIds ?? []).some((id) => sameSessionId(id, sessionId)))?.workspaceId;
			} catch {
				return void 0;
			}
		}
		/** 把主视图切到新会话。startSession 不传 options 时不会初始化草稿，所以
		 * 当前工作区那个空白会话里已输入的未发送内容会原样保留。 */
		async function openFreshSession(ctx, workspaceId) {
			let uiWorkspace;
			let lookupError;
			try {
				uiWorkspace = (typeof ctx.get === "function" ? ctx.get("uiWorkspace") : void 0) ?? ctx.uiWorkspace;
			} catch (error) {
				lookupError = error;
				uiWorkspace = void 0;
			}
			if (uiWorkspace !== void 0) {
				// openWorkspace 返回 Promise：等得到真正切换（或失败原因），比 fire-and-forget 的
				// startSession 更适合在删除后调用；它也复用空白会话、不碰草稿。
				if (typeof uiWorkspace.openWorkspace === "function" && typeof workspaceId === "string" && workspaceId !== "") {
					try {
						await uiWorkspace.openWorkspace(workspaceId);
						return { ok: true, via: "openWorkspace" };
					} catch (error) {
						// 落到 startSession 再试一次（它有「最近工作区」回退）
						if (typeof uiWorkspace.startSession === "function") {
							try {
								uiWorkspace.startSession(workspaceId);
								return { ok: true, via: "startSession" };
							} catch (fallbackError) {
								return { ok: false, via: "startSession", error: fallbackError, lookupError };
							}
						}
						return { ok: false, via: "openWorkspace", error, lookupError };
					}
				}
				if (typeof uiWorkspace.startSession === "function") {
					try {
						uiWorkspace.startSession(workspaceId);
						return { ok: true, via: "startSession" };
					} catch (error) {
						return { ok: false, via: "startSession", error, lookupError };
					}
				}
			}
			// 兜底：触发官方「新会话」命令（ui-workspace 注册的 session.new），
			// 工作区交给它的「当前/最近工作区」回退
			try {
				const shortcuts = ctx.shortcuts;
				if (shortcuts !== void 0 && typeof shortcuts.invoke === "function") {
					shortcuts.invoke("session.new", { region: "page", modal: null, target: null });
					return { ok: true, via: "shortcut" };
				}
			} catch (error) {
				return { ok: false, via: "shortcut", error, lookupError };
			}
			return { ok: false, via: "none", lookupError };
		}
		/** 删除**之前**记下主视图与会话归属：客户端收到 session removed 会立刻把
		 * summary 移出 byId，删除返回后再查 retainedBy 已经读不到「当前会话」了。 */
		function captureMainViewSession(ctx) {
			const id = mainViewSessionId(ctx);
			return { id: typeof id === "string" ? id : void 0, workspaceId: typeof id === "string" ? workspaceIdOf(ctx, id) : void 0 };
		}
		/** 被删的会话如果正是主视图显示的那一个，就把主视图切到新会话。 */
		async function leaveDeletedCurrentSession(ctx, removedIds, captured) {
			const ids = Array.isArray(removedIds) ? removedIds : [];
			if (ids.length === 0) return;
			const snapshot = captured ?? captureMainViewSession(ctx);
			const record = {
				at: new Date().toISOString(),
				captured: snapshot === void 0 ? null : snapshot,
				removedIds: ids,
				matched: false,
				via: null,
				ok: false,
				error: null,
				lookupError: null
			};
			if (snapshot !== void 0 && snapshot.id !== void 0 && ids.some((id) => sameSessionId(id, snapshot.id))) {
				record.matched = true;
				const result = await openFreshSession(ctx, snapshot.workspaceId);
				record.via = result.via;
				record.ok = result.ok;
				record.error = result.error === void 0 ? null : String(result.error);
				record.lookupError = result.lookupError === void 0 ? null : String(result.lookupError);
			}
			// 现场记录（控制台 + localStorage）：删除当前会话后的导航结果，便于排查
			if (record.ok) console.info("[dsh-archived-sessions] delete-navigation", record);
			else console.warn("[dsh-archived-sessions] delete-navigation failed", record);
			try {
				const storage = globalThis.localStorage ?? (typeof window === "undefined" ? void 0 : window.localStorage);
				storage?.setItem("dsh-archived-sessions/last-navigation", JSON.stringify(record));
			} catch { /* 存储不可用时只留控制台 */ }
		}
		/** Host-declared delete-entry switches, mirrored client-side so a toggle
		 * re-renders the entries without re-registering their slots. */
		const DELETE_CONFIG_ID = "dsh-archived-sessions";
		const DELETE_TOGGLE_FIELDS = ["deleteInHeader", "deleteInSidebar", "deleteInMenu"];
		/** 删除确认弹窗的「选项记忆」开关：与三个入口开关同一个 settings 文档（都是 volatile 字段）。 */
		const DELETE_MEMORY_FIELD = "rememberDeleteOptions";
		const DELETE_CONFIG_FIELDS = [...DELETE_TOGGLE_FIELDS, DELETE_MEMORY_FIELD];
		/** 默认只开侧边栏行内按钮（「…」右边）；另两处与选项记忆默认关，管理页工具栏按钮常驻。 */
		const DEFAULT_DELETE_TOGGLES = Object.freeze({ deleteInHeader: false, deleteInSidebar: true, deleteInMenu: false, rememberDeleteOptions: false });
		let deleteToggles = DEFAULT_DELETE_TOGGLES;
		let deleteToggleWriter = () => {};
		const deleteToggleListeners = new Set();
		/** Stable snapshot until a switch changes (useSyncExternalStore contract). */
		function getDeleteToggles() { return deleteToggles; }
		function subscribeDeleteToggles(listener) {
			deleteToggleListeners.add(listener);
			return () => { deleteToggleListeners.delete(listener); };
		}
		/** React binding shared by the entries and the settings page. */
		function useDeleteToggles() { return react.useSyncExternalStore(subscribeDeleteToggles, getDeleteToggles, getDeleteToggles); }
		/** 开关在宿主配置里的落地状态：可用性/可写性/保存进度。设置页据此提示用户，
		 * 免得保存失败时"看着改了、重启就复原"却毫无反馈。 */
		let deleteConfigState = Object.freeze({ status: "loading", writable: false, saving: false, saved: false, error: null });
		const deleteConfigListeners = new Set();
		function getDeleteConfigState() { return deleteConfigState; }
		function subscribeDeleteConfigState(listener) {
			deleteConfigListeners.add(listener);
			return () => { deleteConfigListeners.delete(listener); };
		}
		function useDeleteConfigState() { return react.useSyncExternalStore(subscribeDeleteConfigState, getDeleteConfigState, getDeleteConfigState); }
		function publishDeleteConfigState(patch) {
			const next = { ...deleteConfigState, ...patch };
			if (next.status === deleteConfigState.status && next.writable === deleteConfigState.writable
				&& next.saving === deleteConfigState.saving && next.saved === deleteConfigState.saved
				&& JSON.stringify(next.error) === JSON.stringify(deleteConfigState.error)) return;
			deleteConfigState = Object.freeze(next);
			for (const listener of [...deleteConfigListeners]) listener();
		}
		function writeFailureText(reason) { return reason instanceof Error ? reason.message : String(reason); }
		/** 客户端 configForms 由兄弟插件（@deepseek-ai/dsh-client-ui-settings）提供：cordis 的服务
		 * 查找只沿父链走、客户端 facade 还按 inject 声明做门禁，所以必须写进 inject 并走属性读；
		 * 极端情况（未声明/旧核）退回宽容读取 ctx.get，缺服务也不阻塞插件加载。 */
		function clientConfigForms(ctx) {
			try {
				const forms = ctx.configForms;
				if (forms !== void 0 && forms !== null) return forms;
			} catch { /* 未声明：客户端 facade 会直接拒绝属性读 */ }
			try { const forms = ctx.get("configForms"); return forms === void 0 ? void 0 : forms; } catch { return void 0; }
		}
		/** 保存成功后短暂显示一行绿字（2.5s 后自动收起），失败则常驻红字直到下次成功。 */
		let deleteConfigNoticeTimer = null;
		function flashDeleteConfigSaved() {
			if (deleteConfigNoticeTimer !== null) clearTimeout(deleteConfigNoticeTimer);
			deleteConfigNoticeTimer = setTimeout(() => {
				deleteConfigNoticeTimer = null;
				publishDeleteConfigState({ saved: false });
			}, 2500);
			publishDeleteConfigState({ saved: true });
		}
		/** 设置页底部的状态行：能读写=安心提示；读写失败=红色告警并附宿主原文。 */
		function deleteConfigStateNode(t, state) {
			if (state.error !== null) {
				const reason = state.error.code === "unavailable" ? t("settings.unavailable") : t("settings.saveRefused");
				const text = state.error.message === void 0 ? reason : reason + " (" + state.error.message + ")";
				return (0, react_jsx_runtime.jsx)("div", { className: pcss.settingsStatus + " " + pcss.settingsStatusError, role: "alert", children: text });
			}
			if (state.saved === true) return (0, react_jsx_runtime.jsx)("div", { className: pcss.settingsStatus + " " + pcss.settingsStatusOk, role: "status", children: t("settings.saved") });
			// 宿主没有这个插件的配置命名空间（缺 ui-settings / schema 不 volatile）也算失败。
			if (state.status === "unavailable") return (0, react_jsx_runtime.jsx)("div", { className: pcss.settingsStatus + " " + pcss.settingsStatusError, role: "alert", children: t("settings.unavailable") });
			return null;
		}
		/** 「…」菜单项点选后会随菜单一起卸载，所以确认弹窗不能长在菜单里
		 * （官方 rename/archive 也把弹窗放进 shell.overlay）。这里用一个模块级请求源：
		 * 三个入口只登记"要删哪个会话"，弹窗由 overlay 条目渲染。 */
		let deleteRequestSessionId = null;
		const deleteRequestListeners = new Set();
		function emitDeleteRequest() { for (const listener of [...deleteRequestListeners]) listener(); }
		function getDeleteRequest() { return deleteRequestSessionId; }
		function subscribeDeleteRequest(listener) {
			deleteRequestListeners.add(listener);
			return () => { deleteRequestListeners.delete(listener); };
		}
		function useDeleteRequest() { return react.useSyncExternalStore(subscribeDeleteRequest, getDeleteRequest, getDeleteRequest); }
		function requestSessionDelete(sessionId) { deleteRequestSessionId = sessionId; emitDeleteRequest(); }
		function clearSessionDelete() {
			if (deleteRequestSessionId === null) return;
			deleteRequestSessionId = null;
			emitDeleteRequest();
		}
		/** 删除确认弹窗的「选项记忆」：记住上次对「删除子对话」「删除产出文件」两个选项的
		 * 勾选（细粒度选择依赖具体会话与文件路径，跨弹窗没有意义，故不记忆）。有 localStorage
		 * 时持久化，刷新页面后仍然沿用；无存储环境只在本次运行内有效。 */
		const DELETE_MEMORY_KEY = "dsh-archived-sessions/delete-options";
		function deleteMemoryStorage() {
			try { return typeof localStorage === "undefined" ? null : localStorage; } catch { return null; }
		}
		function readDeleteOptionMemory() {
			const fallback = { subagents: false, files: false };
			try {
				const storage = deleteMemoryStorage();
				const raw = storage === null ? null : storage.getItem(DELETE_MEMORY_KEY);
				if (raw === null || raw === "") return fallback;
				const parsed = JSON.parse(raw);
				// Distinguish "never chose" from "chose unchecked", so a fresh
				// memory-on dialog still defaults sub-conversations to selected.
				if (typeof parsed?.subagents === "boolean" || typeof parsed?.files === "boolean") deleteOptionMemoryKnown = true;
				return { subagents: parsed?.subagents === true, files: parsed?.files === true };
			} catch { return fallback; }
		}
		let deleteOptionMemoryKnown = false;
		let deleteOptionMemory = readDeleteOptionMemory();
		/** 空列表和实际预选共用同一规则：默认只选子对话，避免留下孤儿会话。 */
		function initialDeleteOption(field, remember) {
			if (remember === true && deleteOptionMemoryKnown) return deleteOptionMemory[field] === true;
			return field === "subagents";
		}
		/** 记录一次显式勾选：无论记忆开关是否开启都记下来，之后打开开关即可继承。 */
		function rememberDeleteOption(field, on) {
			deleteOptionMemoryKnown = true;
			if (deleteOptionMemory[field] === on) return;
			deleteOptionMemory = { ...deleteOptionMemory, [field]: on };
			try { deleteMemoryStorage()?.setItem(DELETE_MEMORY_KEY, JSON.stringify(deleteOptionMemory)); } catch { /* 存储不可用：只记在内存里 */ }
		}
		/** 有可删项时显示当前选择；没有可删项时显示本次弹窗的初始勾选。 */
		function deleteOptionChecked(field, remember, available, selected) {
			return available > 0 ? selected > 0 : initialDeleteOption(field, remember);
		}
		/** 「删除子对话 / 删除产出文件」两个选项行的统一渲染：计数徽标 + 勾选后的危险色
		 * 强调；没有可删内容（disabled）时整行置灰、复选框禁用并附上说明。两个删除弹窗共用。 */
		function deleteOptionRow(spec) {
			// 红色只表达「有可删内容但没勾选」的风险（例如子对话会变成孤儿）；
			// 勾选本身不再染红。置灰（没有可删内容）优先于警示。
			const className = [
				pcss.deleteOption,
				spec.checked === true ? pcss.deleteOptionOn : "",
				spec.disabled === true ? pcss.deleteOptionOff : "",
				spec.disabled !== true && spec.warn === true ? pcss.deleteOptionWarn : ""
			].filter((name) => name !== "").join(" ");
			return (0, react_jsx_runtime.jsxs)("div", {
				className,
				"data-delete-option": spec.field,
				"data-count": String(spec.count),
				children: [
					(0, react_jsx_runtime.jsxs)("label", {
						className: pcss.deleteOptionLabel,
						title: spec.disabled === true ? spec.emptyHint : void 0,
						children: [
							(0, react_jsx_runtime.jsx)("input", {
								ref: spec.inputRef,
								type: "checkbox",
								checked: spec.checked === true,
								disabled: spec.disabled === true,
								onChange: (event) => {
									rememberDeleteOption(spec.field, event.target.checked);
									spec.onToggle(event.target.checked);
								}
							}),
							(0, react_jsx_runtime.jsx)("span", { className: pcss.deleteOptionText, children: spec.label }),
							(0, react_jsx_runtime.jsx)("span", { className: pcss.deleteOptionCount, children: spec.countText })
						]
					}),
					(0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: pcss.deleteOptionDetail,
						"aria-label": spec.detailLabel,
						title: spec.detailLabel,
						"aria-expanded": spec.detailOpen === true,
						onClick: spec.onDetail,
						style: { transform: spec.detailOpen === true ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.15s ease" },
						children: (0, react_jsx_runtime.jsx)(primitive("IconTriangleRightFill14", "IconTriangleRightFillRegular"), {})
					}),
					spec.disabled !== true && spec.warn === true && spec.warnHint !== void 0 && (0, react_jsx_runtime.jsx)("span", { className: pcss.deleteOptionHint, role: "status", children: spec.warnHint })
				]
			}, spec.key);
		}
		/** Fold one host config document into the switches; an absent field stays on. */
		function adoptDeleteToggles(value) {
			const document = value !== null && typeof value === "object" ? value : {};
			let changed = false;
			const next = {};
			for (const field of DELETE_CONFIG_FIELDS) {
				next[field] = document[field] === void 0 ? DEFAULT_DELETE_TOGGLES[field] : document[field] !== false;
				if (next[field] !== deleteToggles[field]) changed = true;
			}
			if (!changed) return;
			deleteToggles = Object.freeze(next);
			for (const listener of [...deleteToggleListeners]) listener();
		}

		/** Default request timeout; a hung fetch otherwise leaves the row "loading" forever. */
		const API_TIMEOUT_MS = 15e3;
		/** Mutations can legitimately outlive a detail read (flush + remove). */
		const MUTATION_TIMEOUT_MS = 120e3;
		/** Upper bound for the per-session detail cache (LRU eviction). */
		const DETAILS_CACHE_LIMIT = 50;
		/** A cached detail may paint the delete dialog without a re-read for this long. */
		const DETAILS_CACHE_FRESH_MS = 5000;
		async function api(method, payload, options) {
			const controller = new AbortController();
			const external = options?.signal;
			const abortFromCaller = () => controller.abort();
			let removeExternal = null;
			if (external !== void 0) {
				if (external.aborted) controller.abort();
				else {
					external.addEventListener("abort", abortFromCaller, { once: true });
					removeExternal = () => external.removeEventListener("abort", abortFromCaller);
				}
			}
			// m8: 超时覆盖到响应体读取完成——timer 在 fetch resolve 后不清除，
			// 而是等 response.json() 解析完再 clear，避免响应头到达但 body 挂起
			// 时无限等待（loading 卡住）。
			const timer = setTimeout(() => controller.abort(), options?.timeoutMs ?? API_TIMEOUT_MS);
			const cleanup = () => {
				clearTimeout(timer);
				if (removeExternal !== null) removeExternal();
			};
			const isAbort = (error) => error !== null && typeof error === "object" && error.name === "AbortError";
			const abortError = () => new Error(external?.aborted === true ? `archived API ${method} aborted` : `archived API ${method} timed out`);
			let response;
			try {
				response = await fetch(`/archived/api/${method}`, {
					method: "POST",
					headers: { "content-type": "application/json" },
					body: JSON.stringify(payload ?? {}),
					signal: controller.signal
				});
			} catch (error) {
				cleanup();
				if (isAbort(error)) throw abortError();
				throw error;
			}
			let body;
			try {
				body = await response.json();
			} catch (error) {
				cleanup();
				if (isAbort(error)) throw abortError();
				throw new Error(`archived API ${method} returned a non-JSON response (${response.status})`);
			}
			cleanup();
			if (body === null || typeof body !== "object" || body.ok !== true) {
				throw new Error((body && body.error && body.error.message) || `archived API ${method} failed (${response.status})`);
			}
			return body.value;
		}
		/** 并发上限内的详情读取：host 侧 details 要全量解析会话日志，串行时
		 * "每个子对话一个来回"（有子对话时文件数要等 1~2 秒才出来）；几十个并发
		 * 又会压满事件循环，所以限制 6 路——单会话加几个子对话基本同批返回。 */
		async function mapLimit(items, limit, worker) {
			const list = [...items];
			const results = new Array(list.length);
			let cursor = 0;
			const runners = Array.from({ length: Math.max(1, Math.min(limit, list.length)) }, async () => {
				for (;;) {
					const index = cursor++;
					if (index >= list.length) return;
					try { results[index] = { status: "fulfilled", value: await worker(list[index]) }; }
					catch (reason) { results[index] = { status: "rejected", reason }; }
				}
			});
			await Promise.all(runners);
			return results;
		}
		/** Delete-dialog scan: small sets keep one progressive request per Session;
		 * larger sets use the bulk endpoint (one header snapshot on the Host, far
		 * fewer round-trips). Both paths honour the scan AbortSignal and report
		 * per-Session failures to the caller. */
		const SCAN_BATCH_THRESHOLD = 10;
		const SCAN_BATCH_SIZE = 8;
		async function readDeleteDetails(ids, options) {
			const { signal, freshDetails, rememberDetails, onDetail, onFailure } = options;
			const pending = [];
			for (const id of ids) {
				const cached = freshDetails(id);
				if (cached === void 0) pending.push(id);
				else onDetail(id, cached);
			}
			if (pending.length === 0) return;
			if (ids.length <= SCAN_BATCH_THRESHOLD) {
				await mapLimit(pending, 6, async (id) => {
					try {
						const detail = await api("details", { sessionId: id }, { signal, timeoutMs: 30e3 });
						rememberDetails(id, detail);
						onDetail(id, detail);
					} catch {
						if (signal === void 0 || signal.aborted !== true) onFailure(id);
					}
				});
				return;
			}
			for (let offset = 0; offset < pending.length; offset += SCAN_BATCH_SIZE) {
				if (signal !== void 0 && signal.aborted === true) return;
				const chunk = pending.slice(offset, offset + SCAN_BATCH_SIZE);
				try {
					const value = await api("details-batch", { sessionIds: chunk }, { signal, timeoutMs: 60e3 });
					const sessions = value?.sessions ?? {};
					const failed = new Set(Array.isArray(value?.failed) ? value.failed : []);
					for (const id of chunk) {
						const lite = sessions[id];
						if (lite === void 0) {
							onFailure(id);
							continue;
						}
						onDetail(id, {
							cwd: lite.cwd,
							files: Array.isArray(lite.files) ? lite.files.map((path) => ({ path })) : []
						});
					}
					for (const id of chunk) if (failed.has(id)) onFailure(id);
				} catch {
					if (signal !== void 0 && signal.aborted === true) return;
					// Mixed-version safety: a Host that predates the bulk endpoint still
					// gets a usable scan through the per-session path.
					await mapLimit(chunk, 6, async (id) => {
						try {
							const detail = await api("details", { sessionId: id }, { signal, timeoutMs: 30e3 });
							rememberDetails(id, detail);
							onDetail(id, detail);
						} catch {
							if (signal === void 0 || signal.aborted !== true) onFailure(id);
						}
					});
				}
			}
		}
		function formatBytes(bytes) {
			if (!Number.isFinite(bytes) || bytes < 0) return "0 B";
			if (bytes < 1024) return `${bytes} B`;
			const units = ["KB", "MB", "GB", "TB"];
			let value = bytes;
			let unit = -1;
			do {
				value /= 1024;
				unit++;
			} while (value >= 1024 && unit < units.length - 1);
			return `${value >= 100 ? Math.round(value) : Math.round(value * 10) / 10} ${units[unit]}`;
		}
		function shortId(id) {
			return id.length > 20 ? `${id.slice(0, 10)}…${id.slice(-4)}` : id;
		}
		/** 浏览器端路径 dirname/baseName（client bundle 无 node path）。
		 * s6: 提升为模块级——头部删除弹窗（DeleteSessionAction）与设置面板共用，
		 * 避免在组件闭包内定义导致作用域外组件访问不到。 */
		const dirOf = (p) => {
			const idx = Math.max(p.lastIndexOf("\\"), p.lastIndexOf("/"));
			return idx > 0 ? p.slice(0, idx) : p;
		};
		const baseName = (p) => {
			const idx = Math.max(p.lastIndexOf("\\"), p.lastIndexOf("/"));
			return idx >= 0 ? p.slice(idx + 1) : p;
		};
		/** 路径中间省略的兜底宽度：按半角字符计（全角/中文按 2 计）。删除确认
		 * 弹窗内容列只有 332px，文件行去掉缩进后约容纳 45 个半角字符；取 44 保证
		 * 没有 JS 测量的首帧也不折行、不丢文件名。 */
		const PATH_MIDDLE_BUDGET = 44;
		/** 把绝对路径按宽度预算做中间省略：保留盘符/开头与末尾（优先完整末段文件名），
		 * 中间用 … 代替。measure(text) 返回显示宽度；省略时按半角 1、其他 2 估算。 */
		function middleEllipsisPath(text, maxWidth, measure) {
			const value = typeof text === "string" ? text : "";
			const limit = typeof maxWidth === "number" && maxWidth > 0 ? maxWidth : PATH_MIDDLE_BUDGET;
			const widthOf = typeof measure === "function" ? measure : (s) => {
				let w = 0;
				for (const ch of s) w += ch.codePointAt(0) > 0x2e7f ? 2 : 1;
				return w;
			};
			if (value === "" || widthOf(value) <= limit) return value;
			const chars = Array.from(value);
			const ellipsis = "…";
			const rest = limit - widthOf(ellipsis);
			if (rest <= 2) return ellipsis;
			const isSep = (ch) => ch === "\\" || ch === "/";
			const keepFromEnd = (fraction) => {
				let width = 0;
				let count = 0;
				for (let i = chars.length - 1; i >= 0; i--) {
					const cw = widthOf(chars[i]);
					if (width + cw > rest * fraction) break;
					width += cw;
					count++;
				}
				return Math.max(1, count);
			};
			let sepIndex = -1;
			for (let i = chars.length - 1; i >= 0; i--) {
				if (isSep(chars[i])) { sepIndex = i; break; }
			}
			let tailStart;
			let tailWidth;
			if (sepIndex < 0) {
				// 没有分隔符：只保留末尾约 75% 预算
				tailStart = chars.length - keepFromEnd(0.75);
				tailWidth = widthOf(chars.slice(tailStart).join(""));
			} else {
				// 末段连同它前面的分隔符一起保留：省略号后呈现自然的 …\文件名 / …\末级目录
				tailStart = sepIndex;
				tailWidth = widthOf(chars.slice(tailStart).join(""));
				if (tailWidth <= rest * 0.78) {
					// 文件名完整保留，再向前带上若干完整目录段（合计不超过约 82% 预算）
					while (tailStart > 0) {
						let prevSep = tailStart - 2;
						while (prevSep >= 0 && !isSep(chars[prevSep])) prevSep--;
						if (prevSep < 0) break;
						const candidateWidth = widthOf(chars.slice(prevSep).join(""));
						if (candidateWidth > rest * 0.82) break;
						tailStart = prevSep;
						tailWidth = candidateWidth;
					}
				} else {
					// 末段本身很长：从末尾往前保留约 70% 预算
					tailStart = chars.length - keepFromEnd(0.7);
					tailWidth = widthOf(chars.slice(tailStart).join(""));
				}
			}
			const tail = chars.slice(tailStart).join("");
			const headBudget = rest - tailWidth;
			if (headBudget <= 0) return ellipsis + tail;
			let head = "";
			let headWidth = 0;
			for (let i = 0; i < tailStart; i++) {
				const cw = widthOf(chars[i]);
				if (headWidth + cw > headBudget) break;
				head += chars[i];
				headWidth += cw;
			}
			const lastSepInHead = Math.max(head.lastIndexOf("\\"), head.lastIndexOf("/"));
			if (lastSepInHead > 0) {
				const trimmed = head.slice(0, lastSepInHead + 1);
				if (headWidth - widthOf(trimmed) <= headBudget * 0.6) head = trimmed;
			}
			if (head === "") head = chars[0];
			return head + ellipsis + tail;
		}

		/** 把绝对文件路径转成相对根（会话 cwd / 工作区根）的路径；不在任何根下时
		 * 退回文件名（相对于所属文件夹节点）。只用于显示，复制/打开仍用绝对路径。 */
		function relativeFilePath(filePath, roots) {
			const value = typeof filePath === "string" ? filePath : "";
			if (value === "") return value;
			let best = "";
			for (const root of roots ?? []) {
				if (typeof root !== "string") continue;
				const cleaned = root.replace(/[\\/]+$/, "");
				if (cleaned === "" || cleaned.length <= best.length) continue;
				if (value.startsWith(cleaned + "\\") || value.startsWith(cleaned + "/")) best = cleaned;
			}
			return best === "" ? baseName(value) : value.slice(best.length + 1);
		}
		/** 单行路径文本：绝对路径在容器宽度内做中间省略；完整路径留在 title 与右键菜单。
		 * 浏览器里用 ResizeObserver + Canvas 按真实字体宽度重算；测试/首帧回退到字符预算。 */
		function PathText({ path, style, className }) {
			const ref = (0, react.useRef)(null);
			const [width, setWidth] = (0, react.useState)(0);
			(0, react.useEffect)(() => {
				if (typeof ResizeObserver === "undefined") return void 0;
				const node = ref.current;
				if (node === null || node === void 0 || typeof node.getBoundingClientRect !== "function") return void 0;
				const measureNow = () => {
					const next = node.clientWidth || node.getBoundingClientRect().width || 0;
					if (next > 0) setWidth((prev) => Math.abs(prev - next) < 1 ? prev : next);
				};
				measureNow();
				const observer = new ResizeObserver(measureNow);
				observer.observe(node);
				return () => observer.disconnect();
			}, [path]);
			let display = middleEllipsisPath(path);
			if (width > 0 && typeof document !== "undefined") {
				const node = ref.current;
				if (node !== null && node !== void 0) {
					try {
						const computed = typeof getComputedStyle === "function" ? getComputedStyle(node) : null;
						const canvas = document.createElement("canvas");
						const ctx = canvas.getContext("2d");
						if (ctx !== null && ctx !== void 0 && computed !== null) {
							ctx.font = (computed.fontWeight || "400") + " " + (computed.fontSize || "13px") + " " + (computed.fontFamily || "system-ui");
							display = middleEllipsisPath(path, Math.max(1, width - 2), (s) => ctx.measureText(s).width);
						}
					} catch { /* keep the width-budget fallback */ }
				}
			}
			return (0, react_jsx_runtime.jsx)("span", {
				ref,
				className: className ?? pcss.pathText,
				title: path,
				"data-path-text": "",
				style: { flex: 1, minWidth: 0, display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", ...style },
				children: display
			});
		}
		/** 路径右键菜单的默认项：打开所在目录 / 复制完整路径。 */
		const PATH_MENU_ITEMS = Object.freeze(["openLocation", "copyFullPath"]);
		/** react-dom 的 createPortal：菜单挂到 body，避免被弹窗的 overflow/层叠上下文裁掉。
		 * 旧宿主模块表里没有 react-dom 时退化为行内渲染。 */
		let createPortalToBody = null;
		try {
			const reactDom = require("react-dom");
			if (reactDom !== null && reactDom !== void 0 && typeof reactDom.createPortal === "function") createPortalToBody = reactDom.createPortal;
		} catch { /* render inline */ }
		async function copyPathToClipboard(text) {
			try {
				if (typeof navigator !== "undefined" && navigator !== null && navigator.clipboard !== void 0 && typeof navigator.clipboard.writeText === "function") {
					await navigator.clipboard.writeText(text);
					return true;
				}
			} catch { /* fall back to execCommand */ }
			try {
				if (typeof document !== "undefined" && typeof document.execCommand === "function") {
					const area = document.createElement("textarea");
					area.value = text;
					area.setAttribute("readonly", "");
					area.style.position = "fixed";
					area.style.opacity = "0";
					document.body.appendChild(area);
					area.select();
					const ok = document.execCommand("copy");
					area.remove();
					return ok === true;
				}
			} catch { /* ignore */ }
			return false;
		}
		/** 文件/文件夹行的右键菜单：默认「打开所在目录」「复制完整路径」。
		 * 返回 openPathMenu(event, absolutePath) 与要挂进组件返回树的 pathMenuElement。 */
		function usePathContextMenu(t) {
			const [menu, setMenu] = (0, react.useState)(null);
			const [feedback, setFeedback] = (0, react.useState)(null);
			const [busy, setBusy] = (0, react.useState)(false);
			const menuRef = (0, react.useRef)(null);
			const closeTimer = (0, react.useRef)(null);
			const clearCloseTimer = () => {
				if (closeTimer.current !== null) {
					clearTimeout(closeTimer.current);
					closeTimer.current = null;
				}
			};
			const closeMenu = () => {
				clearCloseTimer();
				setMenu(null);
				setFeedback(null);
				setBusy(false);
			};
			const openMenu = (event, path) => {
				if (event !== null && event !== void 0) {
					if (typeof event.preventDefault === "function") event.preventDefault();
					if (typeof event.stopPropagation === "function") event.stopPropagation();
				}
				clearCloseTimer();
				setFeedback(null);
				setBusy(false);
				const x = event !== null && event !== void 0 && typeof event.clientX === "number" ? event.clientX : 0;
				const y = event !== null && event !== void 0 && typeof event.clientY === "number" ? event.clientY : 0;
				setMenu({ x, y, path: typeof path === "string" ? path : "" });
			};
			(0, react.useEffect)(() => {
				if (menu === null) return void 0;
				if (typeof window === "undefined" || typeof window.addEventListener !== "function") return void 0;
				const onOutside = (event) => {
					const node = menuRef.current;
					if (node !== null && node !== void 0 && typeof node.contains === "function" && node.contains(event.target)) return;
					closeMenu();
				};
				const onKey = (event) => {
					if (event.key === "Escape") closeMenu();
				};
				window.addEventListener("mousedown", onOutside, true);
				window.addEventListener("contextmenu", onOutside, true);
				window.addEventListener("keydown", onKey);
				window.addEventListener("blur", onOutside);
				window.addEventListener("resize", onOutside);
				return () => {
					window.removeEventListener("mousedown", onOutside, true);
					window.removeEventListener("contextmenu", onOutside, true);
					window.removeEventListener("keydown", onKey);
					window.removeEventListener("blur", onOutside);
					window.removeEventListener("resize", onOutside);
				};
			}, [menu]);
			const openLocation = () => {
				if (menu === null || busy) return;
				const target = menu.path;
				setBusy(true);
				setFeedback(null);
				Promise.resolve(api("open-path", { path: target })).then(() => {
					setBusy(false);
					closeMenu();
				}, (reason) => {
					setBusy(false);
					setFeedback({ error: true, text: reason instanceof Error && reason.message !== "" ? reason.message : t("pathOpenFailed") });
				});
			};
			const copyFullPath = () => {
				if (menu === null) return;
				const target = menu.path;
				Promise.resolve(copyPathToClipboard(target)).then((ok) => {
					if (ok) {
						setFeedback({ error: false, text: t("pathCopied") });
						clearCloseTimer();
						closeTimer.current = setTimeout(() => {
							closeTimer.current = null;
							setMenu(null);
							setFeedback(null);
						}, 900);
					} else {
						setFeedback({ error: true, text: t("pathCopyFailed") });
					}
				});
			};
			let pathMenuElement = null;
			if (menu !== null) {
				const viewportW = typeof window !== "undefined" && typeof window.innerWidth === "number" ? window.innerWidth : menu.x + 200;
				const viewportH = typeof window !== "undefined" && typeof window.innerHeight === "number" ? window.innerHeight : menu.y + 120;
				const left = Math.max(8, Math.min(menu.x, viewportW - 192));
				const top = Math.max(8, Math.min(menu.y, viewportH - 112));
				const item = (key, label, onSelect, disabled) => (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					role: "menuitem",
					"data-path-action": key,
					className: pcss.ctxItem,
					disabled: disabled === true,
					onClick: onSelect,
					children: label
				}, key);
				const menuNode = (0, react_jsx_runtime.jsxs)("div", {
					ref: menuRef,
					role: "menu",
					"data-path-menu": "",
					className: pcss.ctxMenu,
					style: { left, top },
					onContextMenu: (event) => { if (typeof event.preventDefault === "function") event.preventDefault(); },
					children: [
						item("openLocation", busy ? t("pathOpening") : t("ctxOpenLocation"), openLocation, busy),
						item("copyFullPath", t("ctxCopyFullPath"), copyFullPath, false),
						feedback !== null && (0, react_jsx_runtime.jsx)("div", {
							role: "status",
							"data-path-feedback": feedback.error ? "error" : "ok",
							style: { fontSize: 11, lineHeight: "16px", padding: "2px 10px 4px", color: feedback.error ? "var(--dsw-alias-state-error-primary)" : "var(--dsw-alias-label-tertiary)", whiteSpace: "normal", wordBreak: "break-all" },
							children: feedback.text
						})
					]
				});
				pathMenuElement = createPortalToBody !== null && typeof document !== "undefined" && document.body !== void 0
					? createPortalToBody(menuNode, document.body)
					: menuNode;
			}
			return { openPathMenu: openMenu, closePathMenu: closeMenu, pathMenuElement };
		}

		/** 文件/文件夹列表的左键滑动多选（与「会话管理」主列表同一手感）：
		 * 在一个行上按下左键时按该行当前选中态决定整轮方向，滑过的行套用同一方向；
		 * 松开鼠标 / 窗口失焦 / 页面隐藏即结束。 */
		function useFileRowDrag() {
			const dragRef = (0, react.useRef)(null);
			const suppressClickRef = (0, react.useRef)(false);
			(0, react.useEffect)(() => {
				if (typeof window === "undefined" || typeof window.addEventListener !== "function") return void 0;
				const end = () => { dragRef.current = null; };
				const onVisibility = () => { if (typeof document !== "undefined" && document.visibilityState === "hidden") end(); };
				window.addEventListener("mouseup", end);
				window.addEventListener("blur", end);
				if (typeof document !== "undefined" && typeof document.addEventListener === "function") document.addEventListener("visibilitychange", onVisibility);
				return () => {
					window.removeEventListener("mouseup", end);
					window.removeEventListener("blur", end);
					if (typeof document !== "undefined" && typeof document.removeEventListener === "function") document.removeEventListener("visibilitychange", onVisibility);
				};
			}, []);
			return { dragRef, suppressClickRef };
		}
		/** 行内可交互控件（复选框、展开箭头等）自己处理点击，不参与滑动多选。 */
		/** 行内可交互控件（复选框、展开箭头等）自己处理点击：click 时不再由 label 额外触发。 */
		function isRowControlTarget(target) {
			if (target === null || target === void 0) return false;
			if (typeof target.closest === "function") return target.closest("input, button") !== null;
			const tag = String(target.tagName || "").toUpperCase();
			return tag === "INPUT" || tag === "BUTTON";
		}
		/** 按下点属于哪种控件：按钮（箭头）不参与拖选；复选框（toggle）可起拖但保留原生点击。 */
		function rowControlKind(target) {
			if (target === null || target === void 0) return null;
			if (typeof target.closest === "function") {
				if (target.closest("button") !== null) return "action";
				if (target.closest("input") !== null) return "toggle";
				return null;
			}
			const tag = String(target.tagName || "").toUpperCase();
			if (tag === "BUTTON") return "action";
			if (tag === "INPUT") return "toggle";
			return null;
		}
		/** 可逆刷选：某行第一次进入本轮拖动时按起始方向切换（未选→选 / 已选→取消），
		 * 回拖再次进入时恢复它拖动前的状态；本来就在目标方向那一侧的行保持不动。 */
		/** 按当前阶段处理一行：涂选阶段应用整轮方向；撤销阶段恢复该行拖动前的状态。
		/** 行上按下左键开始一轮拖动。order 是当前可见行的有序描述（含折叠状态）；
		 * 选中范围始终是「起点行 ↔ 指针当前行」之间的连续区间（类似手机上的拖选）：
		 * 区间内的行套用整轮方向（未选→选 / 已选→取消），滑出区间的行恢复拖动前的状态。
		 * 鼠标过快跳过中间行时，区间会把它们一次性补齐；往回缩、再往前拉都会重新计算。
		 * - 文件行的普通区域：立即按当前状态取反并开始拖选；
		 * - 文件夹行的普通区域：纯点击用于展开/收起，先待定，真正滑到别的行才应用；
		 * - 复选框（toggle）：保留原生点击（未移动时由它切换），同样先待定方向。 */
		function beginRowDrag(drag, event, row, folder, order) {
			if (event !== null && event !== void 0 && typeof event.button === "number" && event.button !== 0) return;
			const kind = rowControlKind(event?.target);
			if (kind === "action") return;
			let ordered = Array.isArray(order) && order.length > 0 ? order : [row];
			let anchorIndex = ordered.findIndex((item) => item.key === row.key);
			if (anchorIndex < 0) {
				ordered = [row];
				anchorIndex = 0;
			}
			const mode = !row.selected;
			const snapshot = row.snapshot !== void 0 ? row.snapshot() : row.selected;
			const pending = kind === "toggle" || folder === true;
			if (!pending && event !== null && event !== void 0 && typeof event.preventDefault === "function") event.preventDefault();
			const state = {
				mode,
				anchorIndex,
				lastIndex: anchorIndex,
				moved: !pending,
				order: ordered,
				visited: new Map(),
				applied: new Set()
			};
			drag.suppressClickRef.current = pending ? false : true;
			drag.dragRef.current = state;
			if (pending) return;
			state.visited.set(row.key, { snapshot, row });
			state.applied.add(row.key);
			row.applyMode(mode);
		}
		/** 左键按住滑到某行：把选中区间更新为「起点行 ↔ 当前行」。
		 * 区间内新进入的行按整轮方向切换（跳过的中间行一次性补齐），
		 * 滑出区间的行（含刚才停留的最后一项）恢复拖动前的状态。 */
		function enterRowDrag(drag, row) {
			const current = drag.dragRef.current;
			if (current === null) return;
			const ordered = current.order;
			const index = ordered.findIndex((item) => item.key === row.key);
			if (index < 0) return;
			if (!current.moved) {
				current.moved = true;
				drag.suppressClickRef.current = true;
			}
			if (index === current.lastIndex) return;
			current.lastIndex = index;
			const lo = Math.min(current.anchorIndex, index);
			const hi = Math.max(current.anchorIndex, index);
			const nextApplied = new Set();
			for (let i = lo; i <= hi; i++) {
				const item = ordered[i];
				if (current.applied.has(item.key)) {
					nextApplied.add(item.key);
					continue;
				}
				let entry = current.visited.get(item.key);
				if (entry === void 0) {
					entry = { snapshot: item.snapshot !== void 0 ? item.snapshot() : item.selected, row: item };
					current.visited.set(item.key, entry);
				}
				item.applyMode(current.mode);
				nextApplied.add(item.key);
			}
			for (const key of current.applied) {
				if (nextApplied.has(key)) continue;
				const entry = current.visited.get(key);
				if (entry === void 0) continue;
				if (entry.row.restore !== void 0) entry.row.restore(entry.snapshot);
				else entry.row.applyMode(entry.snapshot);
			}
			current.applied = nextApplied;
		}
		/** 行内控件（复选框）的 click：若刚才其实是一次滑动多选，阻止原生复选框再切换一次；
		 * 正常点击则放行，由原生 change 切换。 */
		function consumeDragClick(drag, event) {
			if (drag.suppressClickRef.current) {
				if (event !== null && event !== void 0 && typeof event.preventDefault === "function") event.preventDefault();
				drag.suppressClickRef.current = false;
				return true;
			}
			return false;
		}
		/** 文件行点击：勾选由 mousedown 的拖选处理，阻止 label 默认再激活复选框；
		 * 点在复选框本身上时放行原生点击（除非刚完成一次拖动）。 */
		function clickFileRow(drag, event) {
			if (isRowControlTarget(event?.target)) {
				consumeDragClick(drag, event);
				return;
			}
			if (event !== null && event !== void 0 && typeof event.preventDefault === "function") event.preventDefault();
		}
		/** 文件夹行点击：切换展开/收起，不改变勾选；若刚才是一次滑动多选则吞掉这次 click。 */
		function clickFolderRow(drag, event, toggleExpand) {
			if (isRowControlTarget(event?.target)) {
				consumeDragClick(drag, event);
				return;
			}
			if (event !== null && event !== void 0 && typeof event.preventDefault === "function") event.preventDefault();
			if (drag.suppressClickRef.current) {
				drag.suppressClickRef.current = false;
				return;
			}
			toggleExpand();
		}
		/** Resolve the best display title: durable title projection, summary title, display title, then a short id.
		 * m7: session 缺失（如孤儿归档条目）时兜底返回 shortId，避免渲染空标题行。 */
		function sessionTitleOf(s, fallbackId) {
			if (s === void 0) return typeof fallbackId === "string" && fallbackId !== "" ? shortId(fallbackId) : "";
			const projected = s.projectionValues && typeof s.projectionValues === "object" ? s.projectionValues.title : void 0;
			if (typeof projected === "string" && projected !== "") return projected;
			if (typeof s.title === "string" && s.title !== "") return s.title;
			if (typeof s.displayTitle === "string" && s.displayTitle !== "") return s.displayTitle;
			return shortId(s.id);
		}
		function relativeTime(updatedAt, now) {
			const diff = Math.max(0, now - updatedAt);
			const minute = 60 * 1e3;
			const hour = 60 * minute;
			const day = 24 * hour;
			if (diff < minute) return { unit: "now", n: 0 };
			if (diff < hour) return { unit: "minutes", n: Math.floor(diff / minute) };
			if (diff < day) return { unit: "hours", n: Math.floor(diff / hour) };
			if (diff < 30 * day) return { unit: "days", n: Math.floor(diff / day) };
			if (diff < 365 * day) return { unit: "months", n: Math.floor(diff / (30 * day)) };
			return { unit: "years", n: Math.floor(diff / (365 * day)) };
		}
		function timeLabel(updatedAt, now, t) {
			const { unit, n } = relativeTime(updatedAt, now);
			if (unit === "now") return t("time.now");
			return t(`time.${unit}`).replace("{n}", String(n));
		}
		/** 行组件（memo）：props 全部为基本类型/稳定引用，父组件重渲染时未变化的行跳过，
		 * 避免会话高频更新（agent 运行中）导致整个列表反复重建 DOM（打开卡顿优化）。 */
		const SessionRow = (0, react.memo)(function SessionRow(props) {
			const { row, isSelected, isExpanded, hasKids, kidsOpen, depth, timeText, showSubagentBadge,
				currentText, currentHintText, subagentText, detailsLabel, subagentExpandLabel, subagentCollapseLabel,
				onKeyDown, onMouseDown, onMouseEnter, onToggleKids, onToggleDetails, reserveToggle, orphanHintText } = props;
			/** 只有「父行可见」的子代理才缩进：父被归档/过滤掉的孤儿按顶层渲染，
			 * 免得看着像挂在紧邻的无关对话下面。 */
			const nested = row.subagent === true && depth > 0;
			return (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, {
				children: [(0, react_jsx_runtime.jsxs)("div", {
					className: `${pcss.row}${isSelected ? ` ${pcss.rowSelected}` : ""}${row.current ? ` ${pcss.current}` : ""}${nested ? ` ${pcss.subagentRow}` : ""}`,
					// 层级只由子级承担：margin-left 同时决定该层引导线所在的列（depth 1 = 9px，之后每级 +16px）。
					style: nested && depth > 1 ? { marginLeft: 9 + (depth - 1) * 16 } : void 0,
					"aria-selected": isSelected,
					title: row.current ? currentHintText : void 0,
					tabIndex: row.current ? -1 : 0, // m12: 行可聚焦支持键盘选择
					onKeyDown: row.current ? void 0 : (event) => onKeyDown(row.id, event),
					onMouseDown: row.current ? void 0 : (event) => onMouseDown(row.id, event),
					onMouseEnter: row.current ? void 0 : () => onMouseEnter(row.id),
					children: [
						(reserveToggle || hasKids) && (0, react_jsx_runtime.jsx)("span", {
							className: pcss.toggleSlot,
							children: hasKids && (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${pcss.subagentToggle}${kidsOpen ? ` ${pcss.subagentToggleOpen}` : ""}`,
								"aria-label": kidsOpen ? subagentCollapseLabel : subagentExpandLabel,
								"aria-expanded": kidsOpen,
								onMouseDown: (e) => e.stopPropagation(),
								onClick: (e) => {
									e.stopPropagation();
									onToggleKids(row.id);
								},
								children: (0, react_jsx_runtime.jsx)(primitive("IconTriangleRightFill14", "IconTriangleRightFillRegular"), {})
							})
						}),
						(0, react_jsx_runtime.jsx)("span", {
							className: row.current ? `${pcss.check} ${pcss.checkCurrent}` : pcss.check,
							children: row.current ? (0, react_jsx_runtime.jsx)("span", { className: pcss.currentBadge, children: currentText }) : (0, react_jsx_runtime.jsx)("span", {
								className: `${pcss.checkbox}${isSelected ? ` ${pcss.checkboxChecked}` : ""}`,
								children: isSelected && (0, react_jsx_runtime.jsx)(primitive("IconCheckOutline16", "IconCheckOutlineRegular"), { size: 12 })
							})
						}),
						(0, react_jsx_runtime.jsx)("span", { className: pcss.title, title: row.subagent && !nested && orphanHintText !== void 0 ? row.title + " · " + orphanHintText : row.title, children: row.title }),
						timeText !== void 0 && (0, react_jsx_runtime.jsx)("span", { className: pcss.time, title: new Date(row.updatedAt).toLocaleString(), children: timeText }),
						showSubagentBadge && (0, react_jsx_runtime.jsx)("span", { className: pcss.subagentBadge, children: subagentText }),
						(0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `${pcss.chevron}${isExpanded ? ` ${pcss.chevronOpen}` : ""}`,
							"aria-label": detailsLabel,
							"aria-expanded": isExpanded,
							onMouseDown: (e) => e.stopPropagation(),
							onClick: (e) => {
								e.stopPropagation();
								onToggleDetails(row);
							},
							children: (0, react_jsx_runtime.jsx)(primitive("IconTriangleRightFill14", "IconTriangleRightFillRegular"), {})
						})
					]
				}, row.id)]
			});
		});
		function ArchivedSessionsSection({ useSessions, useWorkspaces, refresh, leaveDeletedSession, captureCurrentSession, t }) {
			const deleteToggles = useDeleteToggles();
			const deleteConfig = useDeleteConfigState();
			// 拆开订阅：byId 引用变化才触发重渲染（会话集合更新），phase 单独订阅，
			// 避免 store 顶层对象抖动时全量重渲染（打开卡顿优化）。
			// 已删除名单（本地 + 宿主进程级）变化时重渲染，让过滤立即生效
			const deletedVersion = (0, react.useSyncExternalStore)(subscribeDeletedIds, getDeletedIdsVersion, getDeletedIdsVersion);
			const sessionsById = useSessions((s) => s?.byId);
			const sessionPhase = useSessions((s) => s?.phase);
			// 0.2.x removed `sessions.current`: main-view occupancy is derived from
			// byId[id].retainedBy.mainView (see the client session-references note).
			// Older cores keep the legacy field, so fall back to it when present.
			const legacyCurrent = useSessions((s) => s?.current);
			const currentSessionId = (0, react.useMemo)(() => {
				for (const [id, summary] of Object.entries(sessionsById ?? {})) {
					if (((summary?.retainedBy?.mainView) ?? 0) > 0) return summary.id ?? id;
				}
				return legacyCurrent;
			}, [sessionsById, legacyCurrent]);
			const sessions = { byId: sessionsById, phase: sessionPhase };
			const workspaceState = useWorkspaces((s) => s);
			const archivedIds = workspaceState?.archivedSessionIds ?? [];
			const workspaceItems = workspaceState?.items ?? [];
			const byId = sessionsById ?? {};
			const current = currentSessionId;
			// H1: arrival/loading/error lifecycle from the official stores
			const listPhase = sessionPhase;
			const workspacesState = workspaceState?.state;
			const workspaceError = workspaceState?.error;
			const [tab, setTab] = (0, react.useState)("all");
			// 默认按工作区分组（更贴近"会话归属哪个项目"的使用习惯）
			const [viewMode, setViewMode] = (0, react.useState)("workspace");
			// m11: 60s ticker 驱动相对时间标签自动刷新（cleanup 防止 interval 泄漏；
			// 设置页没有相对时间，不必空转重渲染）。
			const [, setTick] = (0, react.useState)(0);
			(0, react.useEffect)(() => {
				if (tab === "settings") return;
				const timer = setInterval(() => setTick((t) => t + 1), 60e3);
				return () => clearInterval(timer);
			}, [tab]);
			const now = Date.now();
			const [searchQuery, setSearchQuery] = (0, react.useState)("");
			const [expandedParents, setExpandedParents] = (0, react.useState)(() => new Set());
			const toggleSubagents = (0, react.useCallback)((id) => {
				setExpandedParents((prev) => {
					const next = new Set(prev);
					if (next.has(id)) next.delete(id);
					else next.add(id);
					return next;
				});
			}, []);
			// 按工作区分组时的折叠状态：key 为 group.key（工作区 id 或 "__ungrouped__"）。
			const [collapsedGroups, setCollapsedGroups] = (0, react.useState)(() => new Set());
			const toggleGroup = (0, react.useCallback)((key) => {
				setCollapsedGroups((prev) => {
					const next = new Set(prev);
					if (next.has(key)) next.delete(key);
					else next.add(key);
					return next;
				});
			}, []);
			const archivedSet = (0, react.useMemo)(() => new Set(archivedIds), [archivedIds]);
			/** id 归一化工具：byId 的 key 与 parentId 的格式可能不一致（有的带
			 * `session-` 前缀、有的是纯 uuid）。所有归属匹配统一经 normId 双向
			 * 归一，避免子代理被误判为孤儿。 */
			const normId = (id) => (typeof id === "string" && id.startsWith("session-") ? id.slice("session-".length) : id);
			const allRows = (0, react.useMemo)(() => {
				const sortRows = (rows) => rows.sort((a, b) => {
					// 当前会话置顶；无当前会话时按最近更新排序
					if (a.current !== b.current) return a.current ? -1 : 1;
					return (b.updatedAt ?? 0) - (a.updatedAt ?? 0);
				});
				if (tab === "archived") {
					// Skip archive-set ids whose Session record is gone: rendering them as
					// rows would show a raw id whose details/delete both 404. Ids this page
					// just deleted are filtered too (the client store can lag behind).
					return sortRows([...archivedIds].filter((id) => byId[id] !== void 0 && !deletedSessionIds.has(id)).map((id) => ({
						id,
						title: sessionTitleOf(byId[id], id),
						updatedAt: byId[id]?.updatedAt,
						current: id === current,
						subagent: byId[id]?.origin === "subagent",
						parentId: byId[id]?.parentId
					})));
				}
				const all = [];
				for (const [id, s] of Object.entries(byId)) {
					if (archivedSet.has(id)) continue;
					// 刚删除的会话可能还留在客户端 store 里（见 deletedSessionIds）
					if (deletedSessionIds.has(id)) continue;
					if (s.blank) continue;
					all.push({
						id,
						title: sessionTitleOf(s),
						updatedAt: s.updatedAt,
						current: id === current,
						subagent: s.origin === "subagent",
						parentId: s.parentId
					});
				}
				return sortRows(all);
			}, [tab, archivedIds, archivedSet, byId, current, deletedVersion]);
			/** O(1) parent lookups (H2: replaces O(N²) scans): rowById 同时登记原始 id 与
			 * normId 变体，parentId 无论带不带 `session-` 前缀都能命中父行——孤儿子代理的
			 * 「父会话不在当前列表」提示要用它；是否「可见」一律由 visibleIds 判定。 */
			const rowIndex = (0, react.useMemo)(() => {
				const rowById = new Map();
				for (const row of allRows) {
					rowById.set(row.id, row);
					rowById.set(normId(row.id), row);
				}
				return { rowById };
			}, [allRows]);
			/** Title/id local filter (search box). Subagents whose parent is filtered out still show when their own title matches. */
			const filteredRows = (0, react.useMemo)(() => {
				const q = searchQuery.trim().toLowerCase();
				if (q === "") return allRows;
				return allRows.filter((row) => row.title.toLowerCase().includes(q) || row.id.toLowerCase().includes(q));
			}, [allRows, searchQuery]);
			/** 当前列表里「真正可见」的行（含 normId 变体）：父子归属、缩进与展开计数
			 * 一律以它为准——父行被归档/搜索过滤掉时，子代理降级成顶层行而不是硬缩进。 */
			const visibleIds = (0, react.useMemo)(() => {
				const set = new Set();
				for (const row of filteredRows) {
					set.add(row.id);
					set.add(normId(row.id));
				}
				return set;
			}, [filteredRows]);
			/** Same lookup restricted to the rows the search box kept; the grouped
			 * view must resolve its members from here, otherwise search only changes
			 * subagent indentation while every workspace row stays visible. */
			const visibleRowIndex = (0, react.useMemo)(() => {
				const rowById = new Map();
				for (const row of filteredRows) {
					rowById.set(row.id, row);
					rowById.set(normId(row.id), row);
				}
				return { rowById };
			}, [filteredRows]);
			/** Map from parent session id → number of *visible* direct subagent children.
			 * 只数当前列表里的子代理：否则归档页/搜索后会留下点开却是空的「死箭头」。 */
			const subagentCounts = (0, react.useMemo)(() => {
				const counts = new Map();
				for (const row of filteredRows) {
					if (row.subagent !== true || row.parentId === void 0) continue;
					const pid = normId(row.parentId);
					if (!visibleIds.has(pid)) continue;
					counts.set(pid, (counts.get(pid) ?? 0) + 1);
				}
				return counts;
			}, [filteredRows, visibleIds]);
			/** 只要列表里存在可展开的父行，就给所有行预留同宽的挂件栏：
			 * 父行的内容不会再被展开箭头挤出基线。 */
			const reserveToggle = (0, react.useMemo)(() => filteredRows.some((row) => (subagentCounts.get(normId(row.id)) ?? 0) > 0), [filteredRows, subagentCounts]);
			/** 行深度（树结构决定，与展开状态无关）：每棵可见子树的根 0，子代理逐层 +1。
			 * 每层用自己的 margin-left 占一列，引导线随层级右移，父行永远停在基线。 */
			const depthOf = (0, react.useMemo)(() => {
				const childrenOf = new Map();
				for (const row of filteredRows) {
					if (!row.subagent || row.parentId === void 0) continue;
					const parentKey = normId(row.parentId);
					if (!visibleIds.has(parentKey)) continue;
					const list = childrenOf.get(parentKey) ?? [];
					list.push(row.id);
					childrenOf.set(parentKey, list);
				}
				const depth = new Map();
				const visited = new Set();
				const walk = (id, d) => {
					if (visited.has(id)) return; // 防环（损坏数据）
					visited.add(id);
					depth.set(id, d);
					for (const kid of childrenOf.get(normId(id)) ?? []) walk(kid, d + 1);
				};
				// 每棵可见子树的根都要走一遍：非子代理会话同样可以是父行，只从孤儿 subagent
				// 起走会让孙级拿不到 depth（多级缩进直接失效）。
				for (const row of filteredRows) {
					if (row.parentId === void 0 || !visibleIds.has(normId(row.parentId))) walk(row.id, 0);
				}
				return depth;
			}, [filteredRows, visibleIds]);
			/** Flatten rows into display order: top-level sessions first, then each
			 * row's subagent children indented right beneath it. A subagent whose
			 * parent is absent (deleted/archived/not listed) surfaces as a
			 * top-level row itself. */
			const displayRows = (0, react.useMemo)(() => {
				const childrenOf = new Map();
				const tops = [];
				for (const row of filteredRows) {
					const parentKey = row.parentId === void 0 ? void 0 : normId(row.parentId);
					if (!row.subagent || parentKey === void 0 || !visibleIds.has(parentKey)) {
						tops.push(row);
					} else {
						const list = childrenOf.get(parentKey) ?? [];
						list.push(row);
						childrenOf.set(parentKey, list);
					}
				}
				const result = [];
				// 递归挂子代：展开的节点继续深入，子代理的子代理（孙级）也能显示
				const append = (row) => {
					result.push(row);
					const kids = childrenOf.get(normId(row.id));
					if (kids !== void 0 && expandedParents.has(row.id)) {
						for (const kid of kids.sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0))) append(kid);
					}
				};
				for (const top of tops) append(top);
				return result;
			}, [filteredRows, expandedParents, visibleIds]);
			/** Grouped rows for the workspace view: each workspace's accounted
			 * sessions, then a trailing ungrouped bucket. Subagents travel with
			 * their parent: a subagent is placed right after its parent row
			 * inside the same group (parent lookup is workspace-independent, so
			 * ungrouped parents carry their subagents into the ungrouped bucket).
			 * A subagent whose parent is absent surfaces as a top-level row and
			 * is bucketed like any other top-level session. */
			const groups = (0, react.useMemo)(() => {
				// 分组视图对「所有对话」与「归档会话」都生效：工作区归属来自
				// ws.sessionIds，而官方归档只是叠加的标记位（归档会话保留它的
				// sessionIds 槽位），所以归档页同样能按工作区分组。
				if (viewMode !== "workspace") return [];
				const childrenOf = new Map();
				for (const row of filteredRows) {
					if (!row.subagent || row.parentId === void 0) continue;
					const parentKey = normId(row.parentId);
					if (!visibleIds.has(parentKey)) continue;
					const list = childrenOf.get(parentKey) ?? [];
					list.push(row);
					childrenOf.set(parentKey, list);
				}
				/** 归属判定与展开状态无关：子代理永远跟随父会话。
				 * m15: visited 防环——损坏数据（parentId 成环）时不至于无限递归。 */
				const lineageOf = (id) => {
					const ids = [];
					const visited = new Set();
					const walk = (nodeId) => {
						if (visited.has(nodeId)) return;
						visited.add(nodeId);
						ids.push(nodeId);
						const kids = childrenOf.get(normId(nodeId));
						if (kids !== void 0) for (const kid of kids) walk(kid.id);
					};
					walk(id);
					return ids;
				};
				const attachKids = (rows) => {
					const result = [];
					// 递归挂子代：孙级子代理在父级展开时逐层显示
					const append = (row) => {
						result.push(row);
						const kids = childrenOf.get(normId(row.id));
						if (kids !== void 0 && expandedParents.has(row.id)) {
							for (const kid of kids.sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0))) append(kid);
						}
					};
					for (const row of rows) append(row);
					return result;
				};
				const byWorkspace = workspaceItems.map((ws) => {
					const tops = (ws.sessionIds ?? [])
						.map((id) => visibleRowIndex.rowById.get(id) ?? visibleRowIndex.rowById.get(normId(id)))
						.filter((row) => row !== void 0)
						// A subagent can sit in a workspace accounting slot (the startup
						// bootstrap accounts every stored header); nesting it under its
						// parent is the only row it should get. Keep it as a top-level row
						// only when the parent is not visible, so an orphan is never lost.
						.filter((row) => row.subagent !== true || row.parentId === void 0 || !visibleIds.has(normId(row.parentId)));
					// 组内排序：当前会话置顶，其余按最近更新降序（与单列表一致）
					tops.sort((a, b) => {
						if (a.current !== b.current) return a.current ? -1 : 1;
						return (b.updatedAt ?? 0) - (a.updatedAt ?? 0);
					});
					return {
						key: ws.workspaceId,
						label: ws.title,
						rows: attachKids(tops),
						allIds: tops.flatMap((top) => lineageOf(top.id))
					};
				}).filter((group) => group.rows.length > 0);
				const accounted = new Set(byWorkspace.flatMap((group) => group.allIds));
				/** 未分组 = 顶层会话 + 父缺失的孤儿 subagent（与 flat 视图的顶层判定
				 * 一致：`!row.subagent || row.parentId === void 0 || !visibleIds.has(normId(row.parentId))`），
				 * 且不归属任何工作区；已归档的由上层过滤。M5: 修复前孤儿 subagent
				 * 在 workspace 视图下完全不可见。 */
				const ungrouped = filteredRows.filter((row) => !accounted.has(row.id) && (!row.subagent || row.parentId === void 0 || !visibleIds.has(normId(row.parentId))));
				// 未分组同样置顶当前会话
				ungrouped.sort((a, b) => {
					if (a.current !== b.current) return a.current ? -1 : 1;
					return (b.updatedAt ?? 0) - (a.updatedAt ?? 0);
				});
				const result = [...byWorkspace];
				if (ungrouped.length > 0) result.push({ key: "__ungrouped__", label: t("group.ungrouped"), rows: attachKids(ungrouped) });
				return result;
			}, [tab, viewMode, workspaceItems, filteredRows, visibleIds, expandedParents, t, visibleRowIndex]);
			const rows = viewMode === "workspace" ? groups.flatMap((group) => group.rows) : displayRows;
			/** 孤儿 subagent（父行不在当前列表）的悬停提示；父会话标题取自全量索引。 */
			const orphanHintOf = (row) => {
				if (row.subagent !== true || (depthOf.get(row.id) ?? 0) > 0) return void 0;
				const parentTitle = row.parentId === void 0 ? void 0 : rowIndex.rowById.get(normId(row.parentId))?.title;
				return t("subagentOrphan").replace("{n}", parentTitle === void 0 ? t("na") : parentTitle);
			};
			/** H1: show "loading…" instead of a misleading empty state while the baseline is still arriving. */
			const loading = (listPhase === "pending" || workspacesState === "loading") && rows.length === 0;
			// 全选是刻意的"粗暴全选"：折叠分组里看不见的行也计入（用户明确要求保留）。
			const selectableIds = (0, react.useMemo)(() => rows.filter((row) => !row.current).map((row) => row.id), [rows]);
			const [selected, setSelected] = (0, react.useState)(() => new Set());
			/** One workspace-banner toggle: select the whole group, or clear it when
			 * the group is already fully selected. Collapsed members count as rows. */
			const toggleGroupSelection = (0, react.useCallback)((group) => {
				const ids = group.rows.filter((row) => !row.current).map((row) => row.id);
				if (ids.length === 0) return;
				setSelected((prev) => {
					const next = new Set(prev);
					const fullySelected = ids.every((id) => next.has(id));
					for (const id of ids) {
						if (fullySelected) next.delete(id);
						else next.add(id);
					}
					return next;
				});
			}, []);
			/** Whether this banner's toggle currently represents "all selected". */
			const groupFullySelected = (group) => {
				const ids = group.rows.filter((row) => !row.current);
				return ids.length > 0 && ids.every((row) => selected.has(row.id));
			};
			/** M4: 批量操作分批执行（每批 20 个、批间串行），避免全选上千会话时
			 * 上千并发 fetch 打爆浏览器连接池与 host 端请求队列。 */
			const BATCH_SIZE = 20;
			/** extra 可以是固定对象，也可以是按 target id 派生的函数：删除必须给
			 * 每个会话只提交它自己的后代子对话，见 confirmDelete 的说明。 */
			const runBatch = async (method, targets, extra) => {
				const results = [];
				const payloadOf = typeof extra === "function" ? extra : () => extra ?? {};
				for (let i = 0; i < targets.length; i += BATCH_SIZE) {
					const chunk = targets.slice(i, i + BATCH_SIZE);
					// 每批内部并行（host 端 mutation 已串行化，安全），批间 await
					const settled = await Promise.allSettled(chunk.map((id) => api(method, { sessionId: id, ...payloadOf(id) }, { timeoutMs: MUTATION_TIMEOUT_MS })));
					results.push(...settled);
				}
				const okCount = results.filter((r) => r.status === "fulfilled").length;
				const failCount = results.length - okCount;
				if (failCount > 0) {
					const firstFail = results.find((r) => r.status === "rejected");
					const detail = firstFail && firstFail.reason instanceof Error ? firstFail.reason.message : "";
					throw new Error(t("batchResult").replace("{ok}", String(okCount)).replace("{fail}", String(failCount)) + (detail ? `：${detail}` : ""));
				}
				return okCount;
			};
			// 会话主列表的左键滑动多选（可逆刷选 + 跳行补齐），与文件列表共用同一套手势
			const sessionDrag = useFileRowDrag();
			const sessionDragOrderRef = (0, react.useRef)([]);
			const [deleting, setDeleting] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)(null);
			const [confirmOpen, setConfirmOpen] = (0, react.useState)(false);
			// 详情扫描令牌：弹窗关闭/重开后，旧的那轮渐进扫描不再写回状态
			const deleteScanRef = (0, react.useRef)(0);
			// 记忆预选是否仍生效：用户手动改动「文件」选项后置 false，渐进扫描不再自动勾选新文件
			const deletePreselectRef = (0, react.useRef)(false);
			// 渐进扫描中已发现的文件/文件夹与「扫描落定」的 promise（确认删除要等它，别只删一半）
			const scanFilesRef = (0, react.useRef)(null);
			const scanDirsRef = (0, react.useRef)(null);
			const scanPromiseRef = (0, react.useRef)(null);
			// 扫描用的 AbortController：关窗/换目标时取消仍在飞行的 details
			const scanAbortRef = (0, react.useRef)(null);
			// 用户手动动过的文件复选框：渐进扫描不再把它们重新勾上
			const fileChoiceTouchedRef = (0, react.useRef)(new Set());
			const [scanFailures, setScanFailures] = (0, react.useState)(0);
			const cancelDeleteScan = () => {
				deleteScanRef.current++;
				const controller = scanAbortRef.current;
				scanAbortRef.current = null;
				if (controller !== null && controller !== void 0) controller.abort();
				scanFilesRef.current = null;
				scanDirsRef.current = null;
				scanPromiseRef.current = null;
				setScanFailures(0);
			};
			// 细粒度删除：详情面板里勾选的子代理 / 文件（默认都不勾选）
			const [deleteSubagentIds, setDeleteSubagentIds] = (0, react.useState)(() => new Set());
			const [deleteFilePaths, setDeleteFilePaths] = (0, react.useState)(() => new Set());
			const [allDeleteSubagentIds, setAllDeleteSubagentIds] = (0, react.useState)(() => new Set());
			const [allDeleteFilePaths, setAllDeleteFilePaths] = (0, react.useState)(() => new Set());
			const [allDeleteDirs, setAllDeleteDirs] = (0, react.useState)(() => new Set());
			const [subagentDetailOpen, setSubagentDetailOpen] = (0, react.useState)(false);
			const [filesDetailOpen, setFilesDetailOpen] = (0, react.useState)(false);
			const [detailLoading, setDetailLoading] = (0, react.useState)(false);
			// 全选复选框半选态（部分勾选时显示 indeterminate）
			const subagentAllRef = (0, react.useRef)(null);
			const filesAllRef = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				if (subagentAllRef.current !== null) {
					subagentAllRef.current.indeterminate = deleteSubagentIds.size > 0 && deleteSubagentIds.size < allDeleteSubagentIds.size;
				}
			}, [deleteSubagentIds, allDeleteSubagentIds]);
			(0, react.useEffect)(() => {
				if (filesAllRef.current !== null) {
					filesAllRef.current.indeterminate = deleteFilePaths.size > 0 && deleteFilePaths.size < allDeleteFilePaths.size;
				}
			}, [deleteFilePaths, allDeleteFilePaths]);
			const [expandedId, setExpandedId] = (0, react.useState)(null);
			const [detailsCache, setDetailsCache] = (0, react.useState)(() => new Map());
			const [detailsBusyIds, setDetailsBusyIds] = (0, react.useState)(() => new Set());
			const [detailsError, setDetailsError] = (0, react.useState)(null);
			const [selectedFiles, setSelectedFiles] = (0, react.useState)(() => new Set());
			const [fileDeleting, setFileDeleting] = (0, react.useState)(false);
			// 详情面板：产出文件夹展开状态（key = 相对文件夹路径）
			const [expandedFileDirs, setExpandedFileDirs] = (0, react.useState)(() => new Set());
			// 详情面板：显示完整文件路径开关（默认关闭，只显示文件名）
			const [showFilePaths, setShowFilePaths] = (0, react.useState)(false);
			// 文件/文件夹行的右键菜单（打开所在目录 / 复制完整路径）
			const pathMenu = usePathContextMenu(t);
			// 文件/文件夹列表的左键滑动多选
			const fileDrag = useFileRowDrag();
			// 各文件列表当前可见行的顺序（供快速滑动时补齐跳过的行）
			const detailDragOrderRef = (0, react.useRef)([]);
			const batchDragOrderRef = (0, react.useRef)([]);
			// 文件相对路径的根：工作区根 + 已选会话的 cwd（不在根下的文件退回文件名）
			const fileRelRoots = [...(workspaceItems ?? []).map((ws) => ws.path), ...[...selected].map((id) => byId[id]?.cwd)].filter((p) => typeof p === "string");
			// Stable refs for the handlers handed to memoized rows: reading state via
			// refs keeps the callbacks identity-stable, so one checkbox/detail update no
			// longer re-renders every row (the old deps defeated the row memo).
			const selectedRef = (0, react.useRef)(selected);
			selectedRef.current = selected;
			const expandedIdRef = (0, react.useRef)(expandedId);
			expandedIdRef.current = expandedId;
			const detailsCacheRef = (0, react.useRef)(detailsCache);
			detailsCacheRef.current = detailsCache;
			const detailsFetchedAtRef = (0, react.useRef)(new Map());
			/** Write a detail snapshot and stamp its freshness time. */
			const rememberDetails = (id, value) => {
				detailsFetchedAtRef.current.set(id, Date.now());
				setDetailsCache((prev) => {
					const next = new Map(prev);
					next.delete(id);
					next.set(id, value);
					while (next.size > DETAILS_CACHE_LIMIT) {
						const oldest = next.keys().next().value;
						if (oldest === void 0 || oldest === id) break;
						next.delete(oldest);
						detailsFetchedAtRef.current.delete(oldest);
					}
					return next;
				});
			};
			/** Drop cached snapshots after a mutation changes their inputs. */
			const forgetDetails = (ids) => {
				for (const id of ids) detailsFetchedAtRef.current.delete(id);
				setDetailsCache((prev) => {
					let next = prev;
					for (const id of ids) {
						if (!next.has(id)) continue;
						if (next === prev) next = new Map(prev);
						next.delete(id);
					}
					return next;
				});
			};
			/** A cached snapshot fresh enough to seed the delete scan without a re-read. */
			const freshDetailsOf = (id) => {
				const value = detailsCacheRef.current.get(id);
				const at = detailsFetchedAtRef.current.get(id);
				if (value === void 0 || typeof at !== "number" || Date.now() - at > DETAILS_CACHE_FRESH_MS) return void 0;
				return value;
			};
			const switchTab = (0, react.useCallback)((next) => {
				setTab(next);
				setSelected(new Set());
				setExpandedId(null);
				setDetailsError(null);
				setSelectedFiles(new Set()); // m10: 切 tab 清文件选择残留
				setExpandedParents(new Set());
				setCollapsedGroups(new Set());
				setExpandedFileDirs(new Set());
				setSubagentDetailOpen(false);
				setFilesDetailOpen(false);
			}, []);
			const applyRow = (0, react.useCallback)((id, mode) => {
				setSelected((prev) => {
					const next = new Set(prev);
					if (mode) next.add(id);
					else next.delete(id);
					return next;
				});
			}, []);
			/** 会话行的拖选描述：key = 会话 id，选中态读最新 selectedRef。 */
			const sessionDragRow = (id) => ({ key: id, selected: selectedRef.current.has(id), applyMode: (mode) => applyRow(id, mode) });
			const onRowMouseDown = (0, react.useCallback)((id, event) => {
				beginRowDrag(sessionDrag, event, sessionDragRow(id), false, sessionDragOrderRef.current);
			}, [applyRow]);
			const onRowMouseEnter = (0, react.useCallback)((id) => {
				enterRowDrag(sessionDrag, sessionDragRow(id));
			}, [applyRow]);
			/** m12: 键盘选择——行聚焦时 Enter/Space 切换选择（跳过按钮/输入框等交互元素）。 */
			const onRowKeyDown = (0, react.useCallback)((id, event) => {
				const target = event.target;
				if (target !== null && typeof target === "object" && (target.tagName === "BUTTON" || target.tagName === "INPUT")) return;
				if (event.key !== "Enter" && event.key !== " ") return;
				event.preventDefault();
				const mode = !selectedRef.current.has(id);
				applyRow(id, mode);
			}, [applyRow]);
			/** Id of the most recently requested detail row; stale responses are dropped (M7 race guard). */
			const latestDetailsRequest = (0, react.useRef)(null);
			const toggleDetails = (0, react.useCallback)((row) => {
				if (expandedIdRef.current === row.id) {
					setExpandedId(null);
					return;
				}
				setExpandedId(row.id);
				// 切换展开行时清空文件选择，避免把上一行的选中文件带过来误删
				setSelectedFiles(new Set());
				setDetailsError(null);
				if (detailsCacheRef.current.has(row.id)) {
					// LRU touch：把命中的条目移到最近使用位置。注意**不要 return**——缓存只用来首帧直出：
					// 详情是快照，会话随时可能新增产出文件，展开时必须后台重取一次，静默换成最新结果
					// （有缓存时不会显示 loading，失败也不会清空面板）。
					setDetailsCache((prev) => {
						if (!prev.has(row.id)) return prev;
						const next = new Map(prev);
						const value = next.get(row.id);
						next.delete(row.id);
						next.set(row.id, value);
						return next;
					});
				}
				const targetId = row.id;
				latestDetailsRequest.current = targetId;
				setDetailsBusyIds((prev) => new Set(prev).add(targetId));
				api("details", { sessionId: targetId }).then((value) => {
					if (latestDetailsRequest.current !== targetId) return; // 过期响应丢弃，不写缓存不报错
					rememberDetails(targetId, value);
				}).catch((reason) => {
					if (latestDetailsRequest.current !== targetId) return;
					setDetailsError(reason instanceof Error ? reason.message : String(reason));
				}).finally(() => {
					setDetailsBusyIds((prev) => {
						const next = new Set(prev);
						next.delete(targetId);
						return next;
					});
				});
			}, []);
			const selectedCount = selectableIds.filter((id) => selected.has(id)).length;
			const allSelected = selectableIds.length > 0 && selectableIds.every((id) => selected.has(id));
			const toggleAll = () => {
				setSelected(allSelected ? new Set() : new Set(selectableIds));
			};
			/** 打开删除确认：收集选中会话的所有后代子代理（含孙级，来自 byId 树）
			 * 与全部下载/产出文件（逐个拉详情），供详情面板细粒度勾选。默认都不勾选。 */
			const openDeleteConfirm = async () => {
				setConfirmOpen(true);
				setSubagentDetailOpen(false);
				setFilesDetailOpen(false);
				// A previous scan may still be in flight (dialog reopened quickly).
				const previousScan = scanAbortRef.current;
				if (previousScan !== null && previousScan !== void 0) previousScan.abort();
				const controller = new AbortController();
				scanAbortRef.current = controller;
				const scanToken = ++deleteScanRef.current;
				const scanAlive = () => deleteScanRef.current === scanToken;
				let settleScan = () => {};
				scanPromiseRef.current = new Promise((resolve) => { settleScan = resolve; });
				fileChoiceTouchedRef.current = new Set();
				setScanFailures(0);
				const targets = selectableIds.filter((id) => selected.has(id));
				// 子代理树（递归）——比较双方都经 normId：byId 的 key 与 parentId
				// 可能一个带 session- 前缀一个是纯 uuid，单向比较会漏掉子代理
				const kids = new Set();
				const findKids = (id) => {
					const target = normId(id);
					for (const [sid, s] of Object.entries(byId)) {
						if (s.origin === "subagent" && normId(s.parentId) === target && !kids.has(sid)) {
							kids.add(sid);
							findKids(sid);
						}
					}
				};
				for (const id of targets) findKids(id);
				const kidsSet = new Set(kids);
				setAllDeleteSubagentIds(kidsSet);
				setDeleteSubagentIds(initialDeleteOption("subagents", deleteToggles.rememberDeleteOptions) ? new Set(kidsSet) : new Set());
				// 文件列表：选中会话 + 全部后代子代理（详情面板里勾选子代理后，
				// 其产出文件也应出现在可勾选列表中）
				setDetailLoading(true);
				const files = new Set();
				const dirs = new Set();
				scanFilesRef.current = files;
				scanDirsRef.current = dirs;
				const wsRoots = new Set((workspaceItems ?? []).map((ws) => ws.path).map((p) => (typeof p === "string" ? p.replace(/[\\/]+$/, "") : "")));
				// Session cwd is the folder root: never offer it as a delete whole-folder
				// target (the header dialog already had this guard; the section dialog
				// used to miss it, so a produced file directly in cwd could recursively
				// remove the project directory).
				let scanCwd = null;
				// 记忆预选：渐进扫描期间新发现的文件也并入勾选，直到用户手动改动这一项
				deletePreselectRef.current = initialDeleteOption("files", deleteToggles.rememberDeleteOptions);
				// 先清掉上一轮弹窗/选择残留，再交给渐进刷新填充（否则会短暂显示上次的文件）
				setAllDeleteFilePaths(new Set());
				setAllDeleteDirs(new Set());
				setDeleteFilePaths(new Set());
				/** 渐进刷新：每扫完一个会话就更新计数与「有没有东西可删」——发现第一个
				 * 文件就不再置灰，后续响应只更新数字（不必等全部扫完）。 */
				const applyProgress = () => {
					if (!scanAlive()) return;
					const filesSet = new Set(files);
					// 推导产出文件夹（文件的直接父目录去重）——文件夹也能勾选删除。
					// 安全规则：工作区根目录与会话 cwd 绝不作为可删文件夹（AI 直接在工作区根
					// 或 cwd 下生成的文件只删文件本身）；只有根以下的子文件夹才可整删。
					dirs.clear();
					for (const fp of filesSet) {
						const d = dirOf(fp);
						if (d === "" || d === fp || d.endsWith(":")) continue;
						const dNorm = d.replace(/[\\/]+$/, "");
						if (wsRoots.has(dNorm) || wsRoots.size === 0) continue;
						if (scanCwd !== null && dNorm === scanCwd) continue;
						dirs.add(d);
					}
					setAllDeleteFilePaths(filesSet);
					setAllDeleteDirs(dirs);
					if (deletePreselectRef.current) {
						// Merge only paths this scan has not applied yet and that the user
						// has not touched manually: a scan progress tick must never re-check
						// a file the user just unchecked.
						setDeleteFilePaths((prev) => {
							const next = new Set(prev);
							for (const path of [...filesSet, ...dirs]) {
								if (!fileChoiceTouchedRef.current.has(path)) next.add(path);
							}
							return next;
						});
					}
				};
				let failures = 0;
				try {
					await readDeleteDetails([...new Set([...targets, ...kidsSet])], {
						signal: controller.signal,
						freshDetails: freshDetailsOf,
						rememberDetails,
						onDetail: (id, detail) => {
							if (scanCwd === null && typeof detail?.cwd === "string" && detail.cwd !== "") scanCwd = detail.cwd.replace(/[\\/]+$/, "");
							for (const f of detail?.files ?? []) files.add(f.path);
							applyProgress();
						},
						onFailure: () => {
							if (controller.signal.aborted) return;
							failures++;
							if (scanAlive()) setScanFailures(failures);
						}
					});
					applyProgress();
				} finally {
					settleScan();
					if (scanAlive()) {
						setDetailLoading(false);
						setScanFailures(failures);
					}
					if (scanAbortRef.current === controller) scanAbortRef.current = null;
				}
			};
			const confirmDelete = async () => {
				if (deleting || selectedCount === 0) return;
				const targets = selectableIds.filter((id) => selected.has(id));
				// 删除前先记下主视图会话：请求返回后客户端已经把它从列表里摘掉了
				const capturedCurrent = captureCurrentSession?.();
				/** 一个目标的全部子代理后代（byId 树，两侧 id 都经 normId 归一）。
				 * 批量删除必须逐个目标只提交它**自己**的后代：旧实现把「所有选中
				 * 会话的后代合集」广播给每个请求，host 的 invalid-subagent 校验
				 * 会把整批删除打成 403（父会话含子对话时批量删除必失败的根因）。
				 * 先建一次父子索引再按目标遍历，避免 O(目标数 × 会话数) 的全表扫描。 */
				const childrenOf = new Map();
				for (const [sid, summary] of Object.entries(byId)) {
					if (summary.origin !== "subagent" || typeof summary.parentId !== "string") continue;
					const parentKey = normId(summary.parentId);
					const list = childrenOf.get(parentKey) ?? [];
					list.push(sid);
					childrenOf.set(parentKey, list);
				}
				const subtreeOf = (rootId) => {
					const out = new Set();
					// visited 含根，损坏数据里的 parent 环不会把根本身算成自己的后代
					const visited = new Set([normId(rootId)]);
					const stack = [normId(rootId)];
					while (stack.length > 0) {
						const parentKey = stack.pop();
						for (const kid of childrenOf.get(parentKey) ?? []) {
							if (visited.has(kid)) continue;
							visited.add(kid);
							out.add(kid);
							stack.push(normId(kid));
						}
					}
					return out;
				};
				const subtrees = new Map(targets.map((id) => [id, subtreeOf(id)]));
				// 父会话与它自己的子对话同时被选中时，子对话已随父级联删除；再作为
				// 独立目标提交只会 404（记录已不存在）。只提交没有被别的目标覆盖的根。
				const coveredByTarget = new Set();
				for (const kids of subtrees.values()) for (const kid of kids) coveredByTarget.add(kid);
				const roots = targets.filter((id) => !coveredByTarget.has(id));
				// 点击那一刻已发现的文件快照；确认时若扫描还没结束，等它落定并补上之后才发现的文件，
				// 免得只删"扫到一半"的那部分（用户手动取消勾选过的文件不会被重新勾上）
				const discoveredAtClick = new Set(scanFilesRef.current ?? []);
				for (const d of scanDirsRef.current ?? []) discoveredAtClick.add(d);
				const fileSelection = new Set(deleteFilePaths);
				setDeleting(true);
				setError(null);
				try {
					if (scanPromiseRef.current !== null) await scanPromiseRef.current;
					if (deletePreselectRef.current) {
						const addLate = (path) => {
							if (discoveredAtClick.has(path)) return;
							if (fileChoiceTouchedRef.current.has(path)) return;
							fileSelection.add(path);
						};
						for (const fp of scanFilesRef.current ?? []) addLate(fp);
						for (const d of scanDirsRef.current ?? []) addLate(d);
					}
					// 每个根目标只提交自己的后代子对话（勾选过的），文件列表交给 host
					// 按会话产物白名单过滤，广播不会误删别的会话的文件。
					await runBatch("delete", roots, (id) => ({
						subagentIds: [...(subtrees.get(id) ?? [])].filter((kid) => deleteSubagentIds.has(kid)),
						filePaths: [...fileSelection]
					}));
					// 宿主已确认删除：登记这些 id，客户端 store 里可能还没清掉的残留
					// 立刻从列表消失（见 deletedSessionIds 的说明）。
					const removedIds = [];
					for (const id of roots) {
						removedIds.push(id);
						markDeletedSessionIds([id]);
						const pickedKids = [...(subtrees.get(id) ?? [])].filter((kid) => deleteSubagentIds.has(kid));
						markDeletedSessionIds(pickedKids);
						removedIds.push(...pickedKids);
					}
					// 删除的是主视图里的会话时，把界面切到新会话而不是停在已删会话上
					void leaveDeletedSession?.(removedIds, capturedCurrent);
					setSelected(new Set());
					setConfirmOpen(false);
					cancelDeleteScan();
					// s3: 清理被删会话的详情缓存，避免残留过期数据
					forgetDetails(targets);
				} catch (reason) {
					setError(reason instanceof Error ? reason.message : String(reason));
				} finally {
					// Refresh even when the batch failed part-way: some rows may already be gone.
					// The second pull catches the baseline that lands after the delete.
					try {
						await refreshAfterDelete(refresh);
					} catch {
						// catalogue refresh is best-effort
					}
					setDeleting(false);
				}
			};
			const openSelectedFolder = async () => {
				setError(null);
				const targets = selectableIds.filter((id) => selected.has(id));
				const sessionId = targets.length > 0 ? targets[0] : (current !== void 0 && byId[current] !== void 0 ? current : void 0);
				if (sessionId === void 0) return;
				try {
					await api("open-folder", { sessionId });
				} catch (reason) {
					setError(reason instanceof Error ? reason.message : String(reason));
				}
			};
			const [archiving, setArchiving] = (0, react.useState)(false);
			const [archiveConfirmOpen, setArchiveConfirmOpen] = (0, react.useState)(false);
			const archiveSelected = async () => {
				if (archiving || selectedCount === 0) return;
				const targets = selectableIds.filter((id) => selected.has(id));
				setArchiving(true);
				setError(null);
				try {
					await runBatch("archive", targets);
					setSelected(new Set());
					setArchiveConfirmOpen(false);
					// s3: 归档后详情缓存同样失效（列表归属已变）
					forgetDetails(targets);
				} catch (reason) {
					setError(reason instanceof Error ? reason.message : String(reason));
				} finally {
					try {
						await refresh();
					} catch {
						// catalogue refresh is best-effort
					}
					setArchiving(false);
				}
			};
			const unarchiveSelected = async () => {
				if (archiving || selectedCount === 0) return;
				const targets = selectableIds.filter((id) => selected.has(id));
				setArchiving(true);
				setError(null);
				try {
					await runBatch("unarchive", targets);
					setSelected(new Set());
					// s3: 移出归档后同样失效缓存
					forgetDetails(targets);
				} catch (reason) {
					setError(reason instanceof Error ? reason.message : String(reason));
				} finally {
					try {
						await refresh();
					} catch {
						// catalogue refresh is best-effort
					}
					setArchiving(false);
				}
			};
			const switchViewMode = (0, react.useCallback)((mode) => {
				setViewMode(mode);
				setSelected(new Set());
				setExpandedId(null);
				setDetailsError(null);
				setSelectedFiles(new Set()); // m10: 切视图清文件选择残留
				setExpandedParents(new Set());
				setCollapsedGroups(new Set());
				setExpandedFileDirs(new Set());
			}, []);
			const toggleFile = (path) => {
				// Mark the path as user-chosen so a running progressive scan cannot
				// re-check a file the user just unchecked.
				fileChoiceTouchedRef.current.add(path);
				setSelectedFiles((prev) => {
					const next = new Set(prev);
					if (next.has(path)) next.delete(path);
					else next.add(path);
					return next;
				});
			};
			// 文件夹勾选：全选/取消文件夹内所有文件
			const toggleFolderFiles = (flist) => {
				setSelectedFiles((prev) => {
					const next = new Set(prev);
					const paths = flist.map((f) => f.path);
					const allSelected = paths.every((p) => next.has(p));
					for (const p of paths) {
						fileChoiceTouchedRef.current.add(p);
						if (allSelected) next.delete(p);
						else next.add(p);
					}
					return next;
				});
			};
			/** 详情面板文件：显式设置为选中/未选中（滑动多选与点击共用）。 */
			const setSelectedFile = (path, mode) => {
				fileChoiceTouchedRef.current.add(path);
				setSelectedFiles((prev) => {
					if (prev.has(path) === mode) return prev;
					const next = new Set(prev);
					if (mode) next.add(path); else next.delete(path);
					return next;
				});
			};
			/** 详情面板文件夹：把整个文件夹内的文件显式设为选中/未选中。 */
			const setSelectedFolder = (flist, mode) => {
				setSelectedFiles((prev) => {
					const next = new Set(prev);
					for (const f of flist) {
						fileChoiceTouchedRef.current.add(f.path);
						if (mode) next.add(f.path); else next.delete(f.path);
					}
					return next;
				});
			};
			/** 删除确认弹窗文件树：显式设置某个文件/文件夹的勾选（滑动多选）。 */
			const setDeletePathChecked = (path, mode) => {
				fileChoiceTouchedRef.current.add(path);
				setDeleteFilePaths((prev) => {
					if (prev.has(path) === mode) return prev;
					const next = new Set(prev);
					if (mode) next.add(path); else next.delete(path);
					return next;
				});
			};

			/** 详情面板文件夹：把文件夹内文件恢复为拖动前的选中集合（逐个文件，不波及其它文件夹）。 */
			const restoreSelectedFolder = (flist, snapshot) => {
				const wanted = new Set(snapshot);
				setSelectedFiles((prev) => {
					const next = new Set(prev);
					for (const f of flist) {
						if (wanted.has(f.path)) next.add(f.path);
						else next.delete(f.path);
					}
					return next;
				});
			};
			/** 滑动多选的行描述：详情面板文件行。 */
			const dragRowForDetailFile = (f) => ({
				key: "file:" + f.path,
				selected: selectedFiles.has(f.path),
				applyMode: (mode) => setSelectedFile(f.path, mode),
			});
			/** 滑动多选的行描述：详情面板文件夹行（回拖时恢复文件夹内逐个文件的原始勾选）。 */
			const dragRowForDetailFolder = (folder, flist) => ({
				key: "dir:" + folder,
				selected: flist.every((f) => selectedFiles.has(f.path)),
				applyMode: (mode) => setSelectedFolder(flist, mode),
				snapshot: () => flist.filter((f) => selectedFiles.has(f.path)).map((f) => f.path),
				restore: (snap) => restoreSelectedFolder(flist, snap),
			});
			/** 滑动多选的行描述：删除确认弹窗里的文件/文件夹。 */
			const dragRowForDeletePath = (path) => ({
				key: "path:" + path,
				selected: deleteFilePaths.has(path),
				applyMode: (mode) => { if (!deleting) setDeletePathChecked(path, mode); },
			});
			// m9: 文件删除带确认弹窗（与会话删除一致），避免误点永久删除产出文件
			const [fileConfirmOpen, setFileConfirmOpen] = (0, react.useState)(false);
			const [pendingFileDeleteRow, setPendingFileDeleteRow] = (0, react.useState)(null);
			// 删除文件成功提示（3 秒后自动消失）
			const [fileNotice, setFileNotice] = (0, react.useState)(null);
			const noticeTimer = (0, react.useRef)(null);
			(0, react.useEffect)(() => () => {
				if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current);
			}, []);
			const flashFileNotice = (text) => {
				if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current);
				setFileNotice(text);
				noticeTimer.current = window.setTimeout(() => {
					setFileNotice(null);
					noticeTimer.current = null;
				}, 3000);
			};
			const requestFileDelete = (row) => {
				setPendingFileDeleteRow(row);
				setFileConfirmOpen(true);
			};
			const doDeleteSelectedFiles = async () => {
				const row = pendingFileDeleteRow;
				setFileConfirmOpen(false);
				setPendingFileDeleteRow(null);
				if (row === null || row === void 0) return;
				// 只删除当前展开行详情里列出的文件，防止误删其它行残留的选中项
				const current = detailsCache.get(row.id);
				const known = new Set((current?.files ?? []).map((file) => file.path));
				const targets = [...selectedFiles].filter((path) => known.has(path));
				if (targets.length === 0 || fileDeleting) return;
				setFileDeleting(true);
				setError(null);
				try {
					// m9: 并行删除 + 汇总失败（不再因单个失败中断全部）；M6: 传 sessionId
					// 让 host 端校验 path 确属该会话产出文件
					const results = await Promise.allSettled(targets.map((path) => api("delete-file", { path, sessionId: row.id }, { timeoutMs: 30e3 })));
					const failed = results.filter((r) => r.status === "rejected");
					if (failed.length > 0) {
						const detail = failed[0].reason instanceof Error ? failed[0].reason.message : "";
						throw new Error(t("batchResult").replace("{ok}", String(targets.length - failed.length)).replace("{fail}", String(failed.length)) + (detail ? `：${detail}` : ""));
					}
					setSelectedFiles(new Set());
					const value = await api("details", { sessionId: row.id });
					// host 端 files 列表来自会话事件记录（write/edit 的 file_path），
					// 删除物理文件后记录仍在——本地剔除已删路径，避免"文件已删但列表还在"
					const removed = new Set(targets);
					const nextValue = {
						...value,
						files: (value.files ?? []).filter((file) => !removed.has(file.path))
					};
					rememberDetails(row.id, nextValue);
					flashFileNotice(t("fileDeleteDone").replace("{n}", String(targets.length)));
				} catch (reason) {
					setError(reason instanceof Error ? reason.message : String(reason));
				} finally {
					setFileDeleting(false);
				}
			};
			const renderDetails = (row, data, depth = 0, hasToggle = false) => {
				// Align the card with the row's CONTENT (checkbox/title), not the list edge:
				// root rows pad 8px; a subagent adds margin 9 + border 2 + padding 20; each
				// deeper level adds 16. An orphan subagent (parent absent, depth 0) still
				// counts as one level so its card is visibly narrower than a root card.
				// The checkbox sits after the row padding (8px), an optional disclosure
				// slot (20px + 8px gap), and, for nested subagents, margin + guide line
				// + padding-left. +1 is the 14px box centered inside the 16px cell.
				const nested = row.subagent === true && depth > 0;
				const indent = (hasToggle ? 28 : 0) + (nested ? 9 + (depth - 1) * 16 + 23 : 9);
				const loading = data === void 0 && detailsBusyIds.has(row.id);
				const failed = data === void 0 && detailsError !== null;
				const subagents = data?.lineage?.subagents ?? [];
				// s4: 客户端再截断一道（与服务端 MAX_FILES=200 对齐，双保险）
				const files = (data?.files ?? []).slice(0, 200);
				const stats = data?.stats;
				const toolNames = stats && typeof stats.toolCounts === "object" && stats.toolCounts !== null ? Object.keys(stats.toolCounts) : [];
				const fetchList = stats?.fetches ?? [];
				const fileSelectedCount = files.filter((file) => selectedFiles.has(file.path)).length;
				const statRows = stats === void 0 ? [] : [
					[ t("turns"), stats.turns ],
					[ t("steps"), stats.steps ],
					[ t("userMessages"), stats.userMessages ],
					[ t("assistantMessages"), stats.assistantMessages ],
					[ t("toolCalls"), stats.toolCalls ],
					[ t("attachments"), stats.attachments ]
				];
				return (0, react_jsx_runtime.jsxs)("div", {
					className: pcss.details,
					style: { marginLeft: indent },
					children: [
						loading && (0, react_jsx_runtime.jsx)("div", { className: pcss.hint, children: t("detailsLoading") }),
						failed && (0, react_jsx_runtime.jsx)("div", { className: pcss.error, role: "alert", children: detailsError }),
						data !== void 0 && (0, react_jsx_runtime.jsxs)("div", {
							className: pcss.detailBody,
							children: [
								(0, react_jsx_runtime.jsxs)("div", {
									className: pcss.detailGrid,
									children: [
										(0, react_jsx_runtime.jsxs)("div", { className: pcss.detailItem, children: [(0, react_jsx_runtime.jsx)("span", { className: pcss.detailLabel, children: t("size") }), (0, react_jsx_runtime.jsx)("span", { children: data.sizeBytes === null ? t("na") : formatBytes(data.sizeBytes) })] }),
										(0, react_jsx_runtime.jsxs)("div", { className: pcss.detailItem, children: [(0, react_jsx_runtime.jsx)("span", { className: pcss.detailLabel, children: t("updated") }), (0, react_jsx_runtime.jsx)("span", { children: data.updatedAt ? timeLabel(data.updatedAt, now, t) : t("na") })] })
									]
								}),
								statRows.length > 0 && (0, react_jsx_runtime.jsx)("div", {
									className: pcss.detailSection,
									children: t("activity")
								}),
								statRows.length > 0 && (0, react_jsx_runtime.jsxs)("div", {
									className: pcss.detailGrid,
									children: statRows.map(([label, value]) => (0, react_jsx_runtime.jsxs)("div", { className: pcss.detailItem, children: [(0, react_jsx_runtime.jsx)("span", { className: pcss.detailLabel, children: label }), (0, react_jsx_runtime.jsx)("span", { children: value })] }, label))
								}),
								toolNames.length > 0 && (0, react_jsx_runtime.jsx)("div", {
									className: pcss.detailSection,
									children: t("tools")
								}),
								toolNames.length > 0 && (0, react_jsx_runtime.jsx)("div", {
									className: pcss.chips,
									children: toolNames.slice(0, 12).map((name) => (0, react_jsx_runtime.jsxs)("span", { className: pcss.chip, children: [`${name} ×${stats.toolCounts[name]}`] }, name))
								}),
								(0, react_jsx_runtime.jsx)("div", { className: pcss.detailSection, children: t("fetches") }),
								fetchList.length === 0 ? (0, react_jsx_runtime.jsx)("div", { className: pcss.hint, children: t("noFetches") }) : (0, react_jsx_runtime.jsx)("div", {
									className: pcss.fetchList,
									children: fetchList.map((fetch) => (0, react_jsx_runtime.jsxs)("div", {
										className: pcss.fetchRow,
										children: [(0, react_jsx_runtime.jsx)("span", { className: pcss.fetchTool, children: fetch.tool }), fetch.query !== void 0 && (0, react_jsx_runtime.jsx)("span", { className: pcss.fetchQuery, title: fetch.query, children: fetch.query })]
									}, `${fetch.tool}:${fetch.query ?? ""}`))
								}),
								(0, react_jsx_runtime.jsxs)("div", {
									style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 8 },
									children: [(0, react_jsx_runtime.jsx)("div", { style: { fontSize: 12, fontWeight: 500, color: "var(--dsw-alias-label-secondary)", lineHeight: "18px" }, children: t("files") }), (0, react_jsx_runtime.jsxs)("label", {
										style: { display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "var(--dsw-alias-label-tertiary)", cursor: "pointer", lineHeight: "18px", marginTop: 2 },
										children: [(0, react_jsx_runtime.jsx)("input", { type: "checkbox", checked: showFilePaths, onChange: (e) => setShowFilePaths(e.target.checked), style: { cursor: "pointer", margin: 0 } }), "显示路径"]
									})]
								}),
								files.length === 0 ? (0, react_jsx_runtime.jsx)("div", { className: pcss.hint, children: t("noFiles") }) : (() => {
									// 文件分组：工作区根下的直接文件平铺；子文件夹里的文件归入文件夹节点
									// （文件夹可展开查看内部文件）；文件/文件夹多时整体滚动显示
									const wsRoots = (workspaceItems ?? []).map((ws) => ws.path).filter((p) => typeof p === "string").map((p) => p.replace(/[\\/]+$/, ""));
									const groups = new Map();
									const groupFullDirs = new Map();
									const directFiles = [];
									for (const file of files) {
										let root = "";
										for (const r of wsRoots) {
											if (file.path.startsWith(r + "\\") || file.path.startsWith(r + "/")) {
												root = r;
												break;
											}
										}
										if (root === "") {
											// 匹配不到工作区根（文件在注册工作区之外）：兜底显示文件名，
											// 绝不直接显示完整路径
											directFiles.push({ ...file, relName: baseName(file.path), relPath: baseName(file.path) });
											continue;
										}
										const rel = file.path.slice(root.length + 1);
										const sepIdx = Math.max(rel.lastIndexOf("\\"), rel.lastIndexOf("/"));
										if (sepIdx > 0) {
											const folder = rel.slice(0, sepIdx);
											// 记录文件夹完整路径（显示路径开关开启时与文件一致显示完整路径）
											const list = groups.get(folder) ?? [];
											list.push({ ...file, relName: rel.slice(sepIdx + 1), relPath: rel });
											groups.set(folder, list);
											// s5: 浏览器端无 node path，`sep` 不可用——用字面分隔符拼接完整路径
											// （folder 取自 file.path 的原始分隔符；与 dirOf/baseName 的双查一致）
											groupFullDirs.set(folder, root + "\\" + folder);
										} else {
											directFiles.push({ ...file, relName: rel, relPath: rel });
										}
									}
									const dragOrder = [];
									for (const [folder, flist] of groups.entries()) {
										dragOrder.push(dragRowForDetailFolder(folder, flist));
										if (expandedFileDirs.has(folder)) for (const f of flist) dragOrder.push(dragRowForDetailFile(f));
									}
									for (const f of directFiles) dragOrder.push(dragRowForDetailFile(f));
									detailDragOrderRef.current = dragOrder;
									return (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, {
										children: [
											(0, react_jsx_runtime.jsx)("div", {
												style: { maxHeight: 240, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 2 },
												children: (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [[...groups.entries()].map(([folder, flist]) => (0, react_jsx_runtime.jsxs)("div", {
													key: folder,
													style: { display: "contents" },
													children: [
														(0, react_jsx_runtime.jsxs)("label", {
															// 与文件行完全同款：label.selectAll（同高同样式，杜绝间距差异）
															className: pcss.selectAll,
													onContextMenu: (event) => pathMenu.openPathMenu(event, groupFullDirs.get(folder) ?? folder),
															onMouseDown: (event) => beginRowDrag(fileDrag, event, dragRowForDetailFolder(folder, flist), true, detailDragOrderRef.current),
															onMouseEnter: () => enterRowDrag(fileDrag, dragRowForDetailFolder(folder, flist)),
															onClick: (event) => clickFolderRow(fileDrag, event, () => setExpandedFileDirs((prev) => { const next = new Set(prev); if (next.has(folder)) next.delete(folder); else next.add(folder); return next; })),
															children: [(0, react_jsx_runtime.jsx)("input", { type: "checkbox", checked: flist.every((f) => selectedFiles.has(f.path)), onChange: () => toggleFolderFiles(flist), title: t("selectAll") }), (0, react_jsx_runtime.jsx)("button", {
																type: "button",
																"aria-expanded": expandedFileDirs.has(folder),
																"aria-label": expandedFileDirs.has(folder) ? t("subagentCollapse") : t("subagentExpand"),
																style: { border: "none", background: "none", padding: 0, cursor: "pointer", display: "inline-flex", alignItems: "center", flex: "none" },
																onClick: (e) => { e.stopPropagation(); setExpandedFileDirs((prev) => { const next = new Set(prev); if (next.has(folder)) next.delete(folder); else next.add(folder); return next; }); },
																children: (0, react_jsx_runtime.jsx)("span", { style: { display: "inline-flex", transform: expandedFileDirs.has(folder) ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.15s ease" }, children: (0, react_jsx_runtime.jsx)(primitive("IconTriangleRightFill14", "IconTriangleRightFillRegular"), {}) })
																}), (0, react_jsx_runtime.jsxs)("span", { className: pcss.title, title: groupFullDirs.get(folder) ?? folder, style: { display: "flex", alignItems: "baseline" }, children: [(0, react_jsx_runtime.jsx)("span", { style: { flex: "none" }, children: "📁 " }), showFilePaths ? (0, react_jsx_runtime.jsx)(PathText, { path: groupFullDirs.get(folder) ?? folder }) : (0, react_jsx_runtime.jsx)("span", { className: pcss.pathText, title: groupFullDirs.get(folder) ?? folder, children: baseName(folder) }), (0, react_jsx_runtime.jsx)("span", { style: { flex: "none" }, children: `（${flist.length}）` })] })]
														}),
														expandedFileDirs.has(folder) && (0, react_jsx_runtime.jsx)("div", {
															style: { display: "flex", flexDirection: "column", gap: 2, paddingLeft: 24 },
															children: flist.map((f) => (0, react_jsx_runtime.jsxs)("label", {
																className: pcss.selectAll,
																onContextMenu: (event) => pathMenu.openPathMenu(event, f.path),
																onMouseDown: (event) => beginRowDrag(fileDrag, event, dragRowForDetailFile(f), false, detailDragOrderRef.current),
																onMouseEnter: () => enterRowDrag(fileDrag, dragRowForDetailFile(f)),
																onClick: (event) => clickFileRow(fileDrag, event),
																children: [(0, react_jsx_runtime.jsx)("input", { type: "checkbox", checked: selectedFiles.has(f.path), onChange: () => toggleFile(f.path) }), (0, react_jsx_runtime.jsx)("span", { className: pcss.pathText, title: f.path, children: showFilePaths ? (f.relPath ?? f.relName) : f.relName })]
																}, f.path))
														})
													]
												})), directFiles.map((f) => (0, react_jsx_runtime.jsxs)("label", {
													className: pcss.selectAll,
													onContextMenu: (event) => pathMenu.openPathMenu(event, f.path),
													onMouseDown: (event) => beginRowDrag(fileDrag, event, dragRowForDetailFile(f), false, detailDragOrderRef.current),
													onMouseEnter: () => enterRowDrag(fileDrag, dragRowForDetailFile(f)),
													onClick: (event) => clickFileRow(fileDrag, event),
													children: [(0, react_jsx_runtime.jsx)("input", { type: "checkbox", checked: selectedFiles.has(f.path), onChange: () => toggleFile(f.path) }), (0, react_jsx_runtime.jsx)("span", { className: pcss.pathText, title: f.path, children: showFilePaths ? (f.relPath ?? f.relName ?? f.path) : (f.relName ?? f.path) })]
												}, f.path))] })
											}),
											(0, react_jsx_runtime.jsx)("div", {
												className: pcss.fileFooter,
												children: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
													variant: "outline",
													disabled: fileSelectedCount === 0 || fileDeleting,
													onClick: () => requestFileDelete(row), // m9: 先弹确认再删除
													children: fileDeleting ? t("fileDeleting") : `${t("fileDelete")}（${fileSelectedCount}）`
												})
											})
										]
									});
								})(),
								(0, react_jsx_runtime.jsx)("div", { className: pcss.detailSection, children: t("lineage") }),
								// 关联对话区只显示子代理个数（父会话/分叉会话不在详情里列出）
								(0, react_jsx_runtime.jsxs)("div", { className: pcss.lineageRow, children: [(0, react_jsx_runtime.jsx)("span", { className: pcss.detailLabel, children: t("subagent") }), (0, react_jsx_runtime.jsx)("span", { children: `（${subagents.length}）` })] })
							]
						})
					]
				});
			};
			// 会话主列表当前可见行的顺序（折叠的分组与当前会话不参与）：供拖选跨行补齐 / 回拖恢复
			const sessionDragOrder = [];
			if (viewMode === "workspace") {
				for (const group of groups) {
					if (collapsedGroups.has(group.key)) continue;
					for (const row of group.rows) if (row.current !== true) sessionDragOrder.push(sessionDragRow(row.id));
				}
			} else {
				for (const row of rows) if (row.current !== true) sessionDragOrder.push(sessionDragRow(row.id));
			}
			sessionDragOrderRef.current = sessionDragOrder;
			return (0, react_jsx_runtime.jsxs)("div", {
				className: pcss.root + (tab === "settings" ? ` ${pcss.rootSettings}` : ""),
				className: pcss.root + (tab === "settings" ? ` ${pcss.rootSettings}` : ""),
				children: [
					(0, react_jsx_runtime.jsx)("div", { className: pcss.heading, children: t("title") }),
					(0, react_jsx_runtime.jsxs)("div", {
						className: pcss.tabs,
						role: "tablist",
						children: [
							(0, react_jsx_runtime.jsx)("button", {
								type: "button",
								role: "tab",
								"aria-selected": tab === "all",
								className: `${pcss.tab}${tab === "all" ? ` ${pcss.tabActive}` : ""}`,
								onClick: () => switchTab("all"),
								children: t("tab.all")
							}),
							(0, react_jsx_runtime.jsx)("button", {
								type: "button",
								role: "tab",
								"aria-selected": tab === "archived",
								className: `${pcss.tab}${tab === "archived" ? ` ${pcss.tabActive}` : ""}`,
								onClick: () => switchTab("archived"),
								children: t("tab.archived")
							}),
							(0, react_jsx_runtime.jsx)("button", {
								type: "button",
								role: "tab",
								"aria-selected": tab === "settings",
								className: `${pcss.tab}${tab === "settings" ? ` ${pcss.tabActive}` : ""}`,
								onClick: () => switchTab("settings"),
								children: t("tab.settings")
							})
						]
					}),
					tab !== "settings" && (0, react_jsx_runtime.jsx)("div", {
						className: pcss.viewBar,
						children: (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, {
							children: [
								(0, react_jsx_runtime.jsx)("input", {
									type: "search",
									className: pcss.search,
									value: searchQuery,
									placeholder: t("searchPlaceholder"),
									onChange: (e) => setSearchQuery(e.target.value)
								}),
								(0, react_jsx_runtime.jsxs)("div", {
									className: pcss.viewSwitch,
									role: "group",
									children: [
								(0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: `${pcss.viewSwitchItem}${viewMode === "workspace" ? ` ${pcss.viewSwitchItemActive}` : ""}`,
									"aria-pressed": viewMode === "workspace",
									onClick: () => switchViewMode("workspace"),
									children: t("view.workspace")
								}),
								(0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: `${pcss.viewSwitchItem}${viewMode === "flat" ? ` ${pcss.viewSwitchItemActive}` : ""}`,
									"aria-pressed": viewMode === "flat",
									onClick: () => switchViewMode("flat"),
									children: t("view.flat")
								})
							]
						})
							]
						})
					}),
					(0, react_jsx_runtime.jsxs)("div", {
						className: pcss.toolbar,
						children: [
							(0, react_jsx_runtime.jsxs)("label", {
								className: pcss.selectAll,
								children: [(0, react_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: allSelected,
									onChange: toggleAll,
									disabled: selectableIds.length === 0
								}), (0, react_jsx_runtime.jsx)("span", { children: t("selectAll") })]
							}),
							(0, react_jsx_runtime.jsx)("span", { className: pcss.count, children: t("selected").replace("{n}", String(selectedCount)) }),
							tab === "all" && (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								disabled: selectedCount === 0 || archiving,
								onClick: () => setArchiveConfirmOpen(true),
								children: archiving ? t("archiving") : t("archive")
							}),
							tab === "archived" && (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								disabled: selectedCount === 0 || archiving,
								onClick: () => void unarchiveSelected(),
								children: archiving ? t("unarchiving") : t("unarchive")
							}),
							(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								disabled: selectedCount === 0 || deleting,
								onClick: () => void openDeleteConfirm(),
								children: deleting ? t("deleting") : t("delete")
							}),
							(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "outline",
								disabled: rows.length === 0,
								title: t("openFolderHint"),
								onClick: () => void openSelectedFolder(),
								children: (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, {
									children: [(0, react_jsx_runtime.jsx)(primitive("IconFolderOpenOutline16", "IconFolderOpenOutlineRegular"), { size: 14 }), " ", t("openFolder")]
								})
							})
						]
					}),
					error !== null && (0, react_jsx_runtime.jsx)("div", { className: pcss.error, role: "alert", children: error }),
					fileNotice !== null && (0, react_jsx_runtime.jsx)("div", { className: pcss.notice, role: "status", children: fileNotice }),
					workspaceError !== null && workspaceError !== void 0 && (0, react_jsx_runtime.jsx)("div", {
						className: pcss.error,
						role: "alert",
						children: [String(workspaceError.message ?? workspaceError), " ", (0, react_jsx_runtime.jsx)("button", {
							key: "retry",
							type: "button",
							onClick: () => void refresh(),
							children: t("retry")
						})]
					}),
					rows.length === 0 ? (0, react_jsx_runtime.jsx)("div", { className: pcss.empty, children: loading ? t("loading") : t(tab === "all" ? "emptyAll" : "emptyArchived") }) : (viewMode === "workspace" ? (0, react_jsx_runtime.jsx)("div", {
						className: pcss.list,
						children: groups.map((group) => (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, {
							children: [
								(0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: pcss.groupHeader,
									"aria-expanded": !collapsedGroups.has(group.key),
									"aria-label": t(collapsedGroups.has(group.key) ? "group.expand" : "group.collapse"),
									title: t(collapsedGroups.has(group.key) ? "group.expand" : "group.collapse"),
									onClick: () => toggleGroup(group.key),
									children: [
										(0, react_jsx_runtime.jsx)("span", { className: pcss.groupCaret, style: { transform: collapsedGroups.has(group.key) ? "rotate(0deg)" : "rotate(90deg)", transition: "transform 0.15s ease" }, children: (0, react_jsx_runtime.jsx)(primitive("IconTriangleRightFill14", "IconTriangleRightFillRegular"), {}) }),
										(0, react_jsx_runtime.jsx)("span", { className: pcss.groupTitle, children: group.label }),
									(0, react_jsx_runtime.jsxs)("span", {
										role: "button",
										tabIndex: 0,
										className: pcss.groupSelect,
										"aria-label": t("group.selectAll"),
										"aria-pressed": groupFullySelected(group),
										title: t("group.selectAll"),
										onClick: (event) => { event.stopPropagation(); toggleGroupSelection(group); },
										onKeyDown: (event) => { if (event.key !== "Enter" && event.key !== " ") return; event.preventDefault(); event.stopPropagation(); toggleGroupSelection(group); },
										children: [
											(0, react_jsx_runtime.jsx)("span", { className: `${pcss.checkbox}${groupFullySelected(group) ? ` ${pcss.checkboxChecked}` : ""}`, children: groupFullySelected(group) && (0, react_jsx_runtime.jsx)(primitive("IconCheckOutline16", "IconCheckOutlineRegular"), { size: 12 }) }),
											(0, react_jsx_runtime.jsx)("span", { children: t("group.selectAll") })
										]
									}),
										(0, react_jsx_runtime.jsx)("span", { className: pcss.groupCount, children: t("group.sessions").replace("{n}", String(group.rows.length)) })
									]
								}),
								(collapsedGroups.has(group.key) ? [] : group.rows).map((row) => {
									const isSelected = selected.has(row.id);
									const isExpanded = expandedId === row.id;
									const data = isExpanded ? detailsCache.get(row.id) : void 0;
									return (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, {
										children: [
											(0, react_jsx_runtime.jsx)(SessionRow, {
												row,
												isSelected,
												isExpanded,
												hasKids: (subagentCounts.get(normId(row.id)) ?? 0) > 0,
												kidsOpen: expandedParents.has(row.id),
												depth: depthOf.get(row.id) ?? 0,
									reserveToggle,
									orphanHintText: orphanHintOf(row),
												timeText: row.updatedAt !== void 0 && Number.isFinite(row.updatedAt) ? timeLabel(row.updatedAt, now, t) : void 0,
												showSubagentBadge: row.subagent,
												currentText: t("current"),
												currentHintText: t("currentHint"),
												subagentText: t("subagent"),
												detailsLabel: t("details"),
												subagentExpandLabel: t("subagentExpand"),
												subagentCollapseLabel: t("subagentCollapse"),
												onKeyDown: onRowKeyDown,
												onMouseDown: onRowMouseDown,
												onMouseEnter: onRowMouseEnter,
												onToggleKids: toggleSubagents,
												onToggleDetails: toggleDetails
											}),
											isExpanded && renderDetails(row, data, depthOf.get(row.id) ?? 0, reserveToggle || (subagentCounts.get(normId(row.id)) ?? 0) > 0)
										]
									}, row.id);
								})
							]
						}, group.key))
					}) : (0, react_jsx_runtime.jsx)("div", {
						className: pcss.list,
						children: rows.map((row) => {
							const isSelected = selected.has(row.id);
							const isExpanded = expandedId === row.id;
							const data = isExpanded ? detailsCache.get(row.id) : void 0;
							return (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, {
								children: [
									(0, react_jsx_runtime.jsx)(SessionRow, {
										row,
										isSelected,
										isExpanded,
										hasKids: (subagentCounts.get(normId(row.id)) ?? 0) > 0,
										kidsOpen: expandedParents.has(row.id),
										depth: depthOf.get(row.id) ?? 0,
									reserveToggle,
									orphanHintText: orphanHintOf(row),
										timeText: row.updatedAt !== void 0 && Number.isFinite(row.updatedAt) ? timeLabel(row.updatedAt, now, t) : void 0,
										showSubagentBadge: row.subagent,
										currentText: t("current"),
										currentHintText: t("currentHint"),
										subagentText: t("subagent"),
										detailsLabel: t("details"),
										subagentExpandLabel: t("subagentExpand"),
										subagentCollapseLabel: t("subagentCollapse"),
										onKeyDown: onRowKeyDown,
										onMouseDown: onRowMouseDown,
										onMouseEnter: onRowMouseEnter,
										onToggleKids: toggleSubagents,
										onToggleDetails: toggleDetails
									}),
									isExpanded && renderDetails(row, data, depthOf.get(row.id) ?? 0, reserveToggle || (subagentCounts.get(normId(row.id)) ?? 0) > 0)
								]
							}, row.id);
						})
					})),
					pathMenu.pathMenuElement,
					(0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: confirmOpen,
						onClose: () => { if (!deleting) { cancelDeleteScan(); setConfirmOpen(false); } },
						closeLabel: t("close"),
						title: t("delete"),
						description: t("confirm").replace("{n}", String(selectedCount)),
						children: (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, {
							children: [(0, react_jsx_runtime.jsx)("div", { style: { fontSize: 12, color: "var(--dsw-alias-label-tertiary)", marginTop: -8 }, children: t("confirmNote") }), scanFailures > 0 && (0, react_jsx_runtime.jsx)("div", { style: { fontSize: 11, color: "var(--dsw-alias-state-error-primary)", marginTop: 2 }, role: "status", children: t("scanIncomplete").replace("{n}", String(scanFailures)) }), (0, react_jsx_runtime.jsxs)("div", {
								style: { display: "flex", flexDirection: "column", gap: 6, alignItems: "stretch", paddingTop: 8 },
								children: [deleteOptionRow({
										key: "subagents",
										field: "subagents",
										inputRef: subagentAllRef,
										label: t("deleteCascade"),
										count: allDeleteSubagentIds.size,
										countText: t("optionCount").replace("{n}", String(allDeleteSubagentIds.size)),
										checked: deleteOptionChecked("subagents", deleteToggles.rememberDeleteOptions, allDeleteSubagentIds.size, deleteSubagentIds.size),
										warn: allDeleteSubagentIds.size > 0 && deleteSubagentIds.size === 0,
										warnHint: t("deleteWarnSubagents").replace("{n}", String(allDeleteSubagentIds.size)),
										disabled: deleting || allDeleteSubagentIds.size === 0,
										emptyHint: t("optionEmpty"),
										detailLabel: t("deleteDetail"),
										detailOpen: subagentDetailOpen,
										onDetail: () => setSubagentDetailOpen((v) => !v),
										onToggle: (on) => setDeleteSubagentIds(on ? new Set(allDeleteSubagentIds) : new Set())
									}), subagentDetailOpen && (() => {
									// 只显示子代理（选中会话之外的代理）：所有后代（含孙级）都列出
									const kidIds = [...allDeleteSubagentIds];
									const rows = [];
									if (kidIds.length === 0) {
										rows.push((0, react_jsx_runtime.jsx)("div", { key: "__none__", style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)" }, children: t("deleteDetailNone") }));
									} else {
										for (const sid of kidIds) {
											rows.push((0, react_jsx_runtime.jsxs)("label", {
												key: sid,
												style: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--dsw-alias-label-secondary)", cursor: "pointer", wordBreak: "break-all" },
												children: [(0, react_jsx_runtime.jsx)("input", { type: "checkbox", checked: deleteSubagentIds.has(sid), disabled: deleting, onChange: (e) => setDeleteSubagentIds((prev) => { const next = new Set(prev); if (e.target.checked) next.add(sid); else next.delete(sid); return next; }) }), byId[sid]?.title ?? shortId(sid)]
											}));
										}
									}
									return (0, react_jsx_runtime.jsxs)("div", {
										style: { width: "100%", display: "flex", flexDirection: "column", gap: 4, paddingLeft: 8, borderLeft: "2px solid var(--dsw-alias-border-l2)" },
										children: [(0, react_jsx_runtime.jsxs)("div", {
											style: { display: "flex", alignItems: "center", gap: 6, marginTop: 2 },
											children: [(0, react_jsx_runtime.jsx)("div", { style: { fontSize: 12, color: "var(--dsw-alias-label-primary)", fontWeight: 500 }, children: t("deleteDetailSubagents") }), kidIds.length > 0 && (0, react_jsx_runtime.jsx)("span", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)" }, children: `（${kidIds.length}）` })]
										}), (0, react_jsx_runtime.jsx)("div", {
											style: { maxHeight: 240, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 2 },
											children: rows
										})]
									});
								})(), deleteOptionRow({
										key: "files",
										field: "files",
										inputRef: filesAllRef,
										label: t("deleteFiles"),
										count: allDeleteFilePaths.size,
										countText: detailLoading && allDeleteFilePaths.size === 0 ? t("optionCount").replace("{n}", "\u2026") : t("optionCount").replace("{n}", String(allDeleteFilePaths.size)),
										checked: deleteOptionChecked("files", deleteToggles.rememberDeleteOptions, allDeleteFilePaths.size, deleteFilePaths.size),
										disabled: deleting || allDeleteFilePaths.size === 0,
										emptyHint: t("optionEmpty"),
										detailLabel: t("deleteDetail"),
										detailOpen: filesDetailOpen,
										onDetail: () => setFilesDetailOpen((v) => !v),
										onToggle: (on) => { deletePreselectRef.current = false; fileChoiceTouchedRef.current = new Set(); setDeleteFilePaths(on ? new Set([...allDeleteFilePaths, ...allDeleteDirs]) : new Set()); }
									}), filesDetailOpen && (0, react_jsx_runtime.jsxs)("div", {
									style: { width: "100%", display: "flex", flexDirection: "column", gap: 4, paddingLeft: 8, borderLeft: "2px solid var(--dsw-alias-border-l2)" },
									children: [(0, react_jsx_runtime.jsxs)("div", {
										style: { display: "flex", alignItems: "center", gap: 10, marginTop: 2 },
										children: [(0, react_jsx_runtime.jsx)("div", { style: { fontSize: 12, color: "var(--dsw-alias-label-primary)", fontWeight: 500, lineHeight: "18px" }, children: t("deleteDetailFiles") }), (0, react_jsx_runtime.jsxs)("label", {
											style: { display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "var(--dsw-alias-label-tertiary)", cursor: "pointer", lineHeight: "18px", marginTop: 2 },
											children: [(0, react_jsx_runtime.jsx)("input", { type: "checkbox", checked: showFilePaths, onChange: (e) => setShowFilePaths(e.target.checked), style: { cursor: "pointer", margin: 0 } }), "显示路径"]
										})]
									}), (0, react_jsx_runtime.jsx)("div", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)", marginBottom: 2 }, children: t("deleteDetailFilesNote") }), [...allDeleteDirs].length === 0 && [...allDeleteFilePaths].length === 0 ? (0, react_jsx_runtime.jsx)("div", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)" }, children: detailLoading ? t("loading") : t("deleteDetailNone") }) : (() => {
										// 树形分组：文件归入其父目录（文件夹节点可展开查看内部文件）
										const fileGroups = new Map();
										const directFiles = [];
										for (const fp of [...allDeleteFilePaths]) {
											const parent = dirOf(fp);
											if (allDeleteDirs.has(parent)) {
												const list = fileGroups.get(parent) ?? [];
												list.push(fp);
												fileGroups.set(parent, list);
											} else {
												directFiles.push(fp);
											}
										}
										const dragOrder = [];
										for (const dir of [...allDeleteDirs]) {
											dragOrder.push(dragRowForDeletePath(dir));
											if (expandedFileDirs.has(dir)) for (const fp of (fileGroups.get(dir) ?? [])) dragOrder.push(dragRowForDeletePath(fp));
										}
										for (const fp of directFiles) dragOrder.push(dragRowForDeletePath(fp));
										batchDragOrderRef.current = dragOrder;
										return (0, react_jsx_runtime.jsx)("div", {
											style: { maxHeight: 240, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 2 },
											children: (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [[...allDeleteDirs].map((dir) => (0, react_jsx_runtime.jsxs)("div", {
												key: dir,
												style: { display: "contents" },
												children: [
													(0, react_jsx_runtime.jsxs)("label", {
														// 与文件行完全同款：label.selectAll
														className: pcss.selectAll,
														onContextMenu: (event) => pathMenu.openPathMenu(event, dir),
														onMouseDown: (event) => beginRowDrag(fileDrag, event, dragRowForDeletePath(dir), true, batchDragOrderRef.current),
														onMouseEnter: () => enterRowDrag(fileDrag, dragRowForDeletePath(dir)),
														onClick: (event) => clickFolderRow(fileDrag, event, () => setExpandedFileDirs((prev) => { const next = new Set(prev); if (next.has(dir)) next.delete(dir); else next.add(dir); return next; })),
														children: [(0, react_jsx_runtime.jsx)("input", { type: "checkbox", checked: deleteFilePaths.has(dir), disabled: deleting, onChange: (e) => setDeleteFilePaths((prev) => { const next = new Set(prev); if (e.target.checked) next.add(dir); else next.delete(dir); return next; }) }), (0, react_jsx_runtime.jsx)("button", {
															type: "button",
															"aria-expanded": expandedFileDirs.has(dir),
															"aria-label": expandedFileDirs.has(dir) ? t("subagentCollapse") : t("subagentExpand"),
															style: { border: "none", background: "none", padding: 0, cursor: "pointer", display: "inline-flex", alignItems: "center", flex: "none" },
															onClick: (e) => { e.stopPropagation(); setExpandedFileDirs((prev) => { const next = new Set(prev); if (next.has(dir)) next.delete(dir); else next.add(dir); return next; }); },
															children: (0, react_jsx_runtime.jsx)("span", { style: { display: "inline-flex", transform: expandedFileDirs.has(dir) ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.15s ease" }, children: (0, react_jsx_runtime.jsx)(primitive("IconTriangleRightFill14", "IconTriangleRightFillRegular"), {}) })
														}), (0, react_jsx_runtime.jsxs)("span", { className: pcss.title, title: dir, style: { display: "flex", alignItems: "baseline" }, children: [(0, react_jsx_runtime.jsx)("span", { style: { flex: "none" }, children: "📁 " }), showFilePaths ? (0, react_jsx_runtime.jsx)(PathText, { path: dir }) : (0, react_jsx_runtime.jsx)("span", { className: pcss.pathText, title: dir, children: baseName(dir) }), (0, react_jsx_runtime.jsx)("span", { style: { flex: "none" }, children: `（${fileGroups.get(dir)?.length ?? 0}）` })] })]
													}),
													expandedFileDirs.has(dir) && (0, react_jsx_runtime.jsx)("div", {
														style: { display: "flex", flexDirection: "column", gap: 2, paddingLeft: 22 },
														children: (fileGroups.get(dir) ?? []).map((fp) => (0, react_jsx_runtime.jsxs)("label", {
															key: fp,
															style: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--dsw-alias-label-secondary)", cursor: "pointer" },
															onContextMenu: (event) => pathMenu.openPathMenu(event, fp),
															onMouseDown: (event) => beginRowDrag(fileDrag, event, dragRowForDeletePath(fp), false, batchDragOrderRef.current),
															onMouseEnter: () => enterRowDrag(fileDrag, dragRowForDeletePath(fp)),
															onClick: (event) => clickFileRow(fileDrag, event),
															children: [(0, react_jsx_runtime.jsx)("input", { type: "checkbox", checked: deleteFilePaths.has(fp), disabled: deleting, onChange: (e) => setDeleteFilePaths((prev) => { const next = new Set(prev); if (e.target.checked) next.add(fp); else next.delete(fp); return next; }) }), (0, react_jsx_runtime.jsx)("span", { className: pcss.pathText, title: fp, children: showFilePaths ? relativeFilePath(fp, fileRelRoots) : baseName(fp) })]
															}))
													})
												]
											})), directFiles.map((fp) => (0, react_jsx_runtime.jsxs)("label", {
												key: fp,
												style: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--dsw-alias-label-secondary)", cursor: "pointer" },
												onContextMenu: (event) => pathMenu.openPathMenu(event, fp),
												onMouseDown: (event) => beginRowDrag(fileDrag, event, dragRowForDeletePath(fp), false, batchDragOrderRef.current),
												onMouseEnter: () => enterRowDrag(fileDrag, dragRowForDeletePath(fp)),
												onClick: (event) => clickFileRow(fileDrag, event),
												children: [(0, react_jsx_runtime.jsx)("input", { type: "checkbox", checked: deleteFilePaths.has(fp), disabled: deleting, onChange: (e) => setDeleteFilePaths((prev) => { const next = new Set(prev); if (e.target.checked) next.add(fp); else next.delete(fp); return next; }) }), (0, react_jsx_runtime.jsx)("span", { className: pcss.pathText, title: fp, children: showFilePaths ? relativeFilePath(fp, fileRelRoots) : baseName(fp) })]
												}))] })
										});
									})()]
								})]
							})]
						}),
						footer: (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							disabled: deleting,
							onClick: () => { cancelDeleteScan(); setConfirmOpen(false); },
							children: t("cancel")
						}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							className: pcss.dangerButton,
							disabled: deleting,
							onClick: confirmDelete,
							children: deleting ? t("deleting") : t("deleteConfirm")
						})] })
					}),
					(0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: archiveConfirmOpen,
						onClose: () => { if (!archiving) setArchiveConfirmOpen(false); },
						closeLabel: t("close"),
						title: t("archive"),
						description: t("archiveConfirm").replace("{n}", String(selectedCount)),
						footer: (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							disabled: archiving,
							onClick: () => setArchiveConfirmOpen(false),
							children: t("cancel")
						}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							disabled: archiving,
							onClick: archiveSelected,
							children: archiving ? t("archiving") : t("archive")
						})] })
					}),
					// m9: 文件删除确认弹窗
					(0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: fileConfirmOpen,
						onClose: () => { if (!fileDeleting) setFileConfirmOpen(false); },
						closeLabel: t("close"),
						title: t("fileDelete"),
						description: t("fileDeleteConfirm").replace("{n}", String(pendingFileDeleteRow !== null && pendingFileDeleteRow !== void 0 ? [...selectedFiles].filter((path) => (detailsCache.get(pendingFileDeleteRow.id)?.files ?? []).some((file) => file.path === path)).length : 0)),
						footer: (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							disabled: fileDeleting,
							onClick: () => setFileConfirmOpen(false),
							children: t("cancel")
						}), (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "outline",
							disabled: fileDeleting,
							onClick: () => void doDeleteSelectedFiles(),
							children: fileDeleting ? t("fileDeleting") : t("fileDelete")
						})] })
					})
					,
					tab === "settings" && (0, react_jsx_runtime.jsxs)("div", { className: pcss.settings, children: [
						(0, react_jsx_runtime.jsx)("div", { className: pcss.settingsTitle, children: t("settings.title") }),
						(0, react_jsx_runtime.jsx)("div", { className: pcss.settingsHint, children: t("settings.hint") }),
						DELETE_TOGGLE_FIELDS.map((field) =>
							(0, react_jsx_runtime.jsxs)("label", { className: pcss.settingsRow, children: [
								(0, react_jsx_runtime.jsx)("input", { type: "checkbox", checked: deleteToggles[field], onChange: (event) => deleteToggleWriter(field, event.target.checked) }),
								(0, react_jsx_runtime.jsxs)("span", { className: pcss.settingsRowText, children: [
									(0, react_jsx_runtime.jsx)("span", { className: pcss.settingsRowLabel, children: t("settings." + field) }),
									(0, react_jsx_runtime.jsx)("span", { className: pcss.settingsRowHint, children: t("settings." + field + "Hint") })
								] })
							] }, field)),
						(0, react_jsx_runtime.jsxs)("div", { className: pcss.settingsSection, children: [
							(0, react_jsx_runtime.jsx)("div", { className: pcss.settingsTitle, children: t("settings.memoryTitle") }),
							(0, react_jsx_runtime.jsx)("div", { className: pcss.settingsHint, children: t("settings.memoryHint") }),
							(0, react_jsx_runtime.jsxs)("label", { className: pcss.settingsRow, children: [
								(0, react_jsx_runtime.jsx)("input", { type: "checkbox", checked: deleteToggles[DELETE_MEMORY_FIELD], onChange: (event) => deleteToggleWriter(DELETE_MEMORY_FIELD, event.target.checked) }),
								(0, react_jsx_runtime.jsxs)("span", { className: pcss.settingsRowText, children: [
									(0, react_jsx_runtime.jsx)("span", { className: pcss.settingsRowLabel, children: t("settings." + DELETE_MEMORY_FIELD) }),
									(0, react_jsx_runtime.jsx)("span", { className: pcss.settingsRowHint, children: t("settings." + DELETE_MEMORY_FIELD + "Hint") })
								] })
							] })
						] }),
						deleteConfigStateNode(t, deleteConfig)
					] })
				]
			});
		}
		/** 会话头部操作区的删除按钮组件（conversation.session.header.actions slot）。
		 * 官方 slot 自动注入 sessionId、t 与 useSessions；删除动作通过 onDelete 回调
		 * 由 apply 闭包提供（内部调用 /archived/api/delete 并刷新会话/工作区列表）。
		 * 确认弹窗与设置面板一致：可细粒度勾选删除的子对话（含孙级）与下载/产出文件，
		 * 默认都不勾选——只删所选会话本身。 */
		function DeleteSessionAction({ sessionId, t, useSessions, onDelete, variant, useMenuOpenState, captureCurrentSession }) {
			const deleteToggles = useDeleteToggles();
			// 菜单项变体：官方只给菜单 slot 注入 useMenuOpenState，点选后要先收菜单。
			const menuOpen = variant === "menu" && typeof useMenuOpenState === "function" ? useMenuOpenState() : void 0;
			// overlay 变体（shell.overlay 里那个常驻确认弹窗）靠这条请求知道删哪个会话。
			const requestId = useDeleteRequest();
			const targetId = variant === "overlay" ? requestId : sessionId;
			const [open, setOpen] = (0, react.useState)(false);
			const [deleting, setDeleting] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)(null);
			// 详情扫描令牌：弹窗关闭/重开后，旧的那轮渐进扫描不再写回状态
			const deleteScanRef = (0, react.useRef)(0);
			// 记忆预选是否仍生效：用户手动改动「文件」选项后置 false，渐进扫描不再自动勾选新文件
			const deletePreselectRef = (0, react.useRef)(false);
			// 渐进扫描中已发现的文件与「扫描落定」的 promise（确认删除要等它，别只删一半）
			const scanFilesRef = (0, react.useRef)(null);
			const scanPromiseRef = (0, react.useRef)(null);
			const scanAbortRef = (0, react.useRef)(null);
			const fileChoiceTouchedRef = (0, react.useRef)(new Set());
			const [scanFailures, setScanFailures] = (0, react.useState)(0);
			// 细粒度选项：全部子对话 / 已勾选子对话；全部文件 / 已勾选文件
			const [allSubagentIds, setAllSubagentIds] = (0, react.useState)(() => new Set());
			const [subagentIds, setSubagentIds] = (0, react.useState)(() => new Set());
			const [allFiles, setAllFiles] = (0, react.useState)(() => new Set());
			const [filePaths, setFilePaths] = (0, react.useState)(() => new Set());
			// 可勾选整删的产出文件夹（文件父目录去重；不外推工作区根）
			const [allDirs, setAllDirs] = (0, react.useState)(() => new Set());
			const [expandedFileDirs, setExpandedFileDirs] = (0, react.useState)(() => new Set());
			const [detailLoading, setDetailLoading] = (0, react.useState)(false);
			const [subagentDetailOpen, setSubagentDetailOpen] = (0, react.useState)(false);
			const [filesDetailOpen, setFilesDetailOpen] = (0, react.useState)(false);
			const [showFilePaths, setShowFilePaths] = (0, react.useState)(false);
			// 文件/文件夹行的右键菜单（打开所在目录 / 复制完整路径）
			const pathMenu = usePathContextMenu(t);
			// 文件/文件夹列表的左键滑动多选
			const fileDrag = useFileRowDrag();
			const singleDragOrderRef = (0, react.useRef)([]);
			const byId = (typeof useSessions === "function" ? useSessions((s) => s?.byId) : void 0) ?? {};
			// 会话工作目录作为"根"：根本身绝不整删，根以下的子文件夹才可整删
			const sessionCwd = typeof byId[targetId]?.cwd === "string" ? byId[targetId].cwd : void 0;
			// 文件显示相对路径时的根（会话 cwd）；不在根下的文件退回文件名
			const fileRelRoots = typeof sessionCwd === "string" && sessionCwd !== "" ? [sessionCwd] : [];
			/** 打开确认弹窗：收集该会话的全部后代子对话（递归，byId 树）与
			 * 全部下载/产出文件（主会话 + 子对话逐个拉详情）。默认都不勾选。 */
			const openConfirm = async () => {
				setOpen(true);
				setSubagentDetailOpen(false);
				setFilesDetailOpen(false);
				const previousScan = scanAbortRef.current;
				if (previousScan !== null && previousScan !== void 0) previousScan.abort();
				const controller = new AbortController();
				scanAbortRef.current = controller;
				fileChoiceTouchedRef.current = new Set();
				setScanFailures(0);
				const scanToken = ++deleteScanRef.current;
				const scanAlive = () => deleteScanRef.current === scanToken;
				let settleScan = () => {};
				scanPromiseRef.current = new Promise((resolve) => { settleScan = resolve; });
				const normId = (id) => (typeof id === "string" && id.startsWith("session-") ? id.slice("session-".length) : id);
				const kids = new Set();
				const findKids = (id) => {
					const target = normId(id);
					for (const [sid, s] of Object.entries(byId)) {
						if (s?.origin === "subagent" && normId(s.parentId) === target && !kids.has(sid)) {
							kids.add(sid);
							findKids(sid);
						}
					}
				};
				findKids(targetId);
				const kidsSet = new Set(kids);
				setAllSubagentIds(kidsSet);
				setSubagentIds(initialDeleteOption("subagents", deleteToggles.rememberDeleteOptions) ? new Set(kidsSet) : new Set());
				setDetailLoading(true);
				const files = new Set();
				scanFilesRef.current = files;
				// 用主会话详情返回的 cwd 作为"根"（比 byId 投影更可靠）；
				// 拿不到时宁可不推导文件夹（安全：绝不整删未知根目录）
				let rootCwd = typeof sessionCwd === "string" ? sessionCwd : null;
				// 记忆预选：渐进扫描期间新发现的文件也并入勾选，直到用户手动改动这一项
				deletePreselectRef.current = initialDeleteOption("files", deleteToggles.rememberDeleteOptions);
				// 先清掉上一轮弹窗/选择残留，再交给渐进刷新填充（否则会短暂显示上次的文件）
				setAllFiles(new Set());
				setAllDirs(new Set());
				setFilePaths(new Set());
				/** 渐进刷新：每扫完一个会话就更新计数与「有没有东西可删」——发现第一个
				 * 文件就不再置灰，后续响应只更新数字（不必等全部扫完）。 */
				const applyProgress = () => {
					if (!scanAlive()) return;
					const filesSet = new Set(files);
					// 推导可整删的产出文件夹：文件父目录去重；安全规则——会话工作目录
					// 根绝不整删（AI 直接在工作区根下生成的文件只删文件本身），根以下的
					// 子文件夹可整删。
					const dirs = new Set();
					if (rootCwd !== null && rootCwd !== "") {
						const cwdNorm = rootCwd.replace(/[\\/]+$/, "");
						for (const fp of filesSet) {
							const d = dirOf(fp);
							if (d === "" || d === fp || d.endsWith(":")) continue;
							const dNorm = d.replace(/[\\/]+$/, "");
							if (dNorm === cwdNorm) continue;
							dirs.add(d);
						}
					}
					setAllFiles(filesSet);
					setAllDirs(dirs);
					if (deletePreselectRef.current) {
						setFilePaths((prev) => {
							const next = new Set(prev);
							for (const path of filesSet) {
								if (!fileChoiceTouchedRef.current.has(path)) next.add(path);
							}
							return next;
						});
					}
				};
				let failures = 0;
				try {
					await readDeleteDetails([...new Set([targetId, ...kidsSet])], {
						signal: controller.signal,
						freshDetails: () => void 0,
						rememberDetails: () => {},
						onDetail: (id, detail) => {
							if (rootCwd === null && typeof detail?.cwd === "string" && detail.cwd !== "") rootCwd = detail.cwd;
							for (const f of detail?.files ?? []) files.add(f.path);
							applyProgress();
						},
						onFailure: () => {
							if (controller.signal.aborted) return;
							failures++;
							if (scanAlive()) setScanFailures(failures);
						}
					});
					applyProgress();
					setExpandedFileDirs(new Set());
				} finally {
					settleScan();
					if (scanAlive()) {
						setDetailLoading(false);
						setScanFailures(failures);
					}
					if (scanAbortRef.current === controller) scanAbortRef.current = null;
				}
			};
			/** 关掉弹窗；overlay 变体还要清掉请求，否则它一直想开着。 */
			const closeDialog = () => {
				if (deleting) return;
				deleteScanRef.current++; // 关掉弹窗后旧的那轮渐进扫描不再写回状态
				const controller = scanAbortRef.current;
				scanAbortRef.current = null;
				if (controller !== null && controller !== void 0) controller.abort();
				scanFilesRef.current = null;
				scanPromiseRef.current = null;
				setScanFailures(0);
				setOpen(false);
				if (variant === "overlay") clearSessionDelete();
			};
			const confirmDelete = async () => {
				if (deleting || typeof onDelete !== "function") return;
				// 点击那一刻的主视图快照：删除请求返回前客户端就可能已经摘掉该会话，
				// 等扫描/请求结束再判断就太晚了
				const capturedCurrent = captureCurrentSession?.();
				// 点击那一刻已发现的文件快照；确认时若扫描还没结束，等它落定并补上之后才发现的文件
				const discoveredAtClick = new Set(scanFilesRef.current ?? []);
				const fileSelection = new Set(filePaths);
				setDeleting(true);
				setError(null);
				try {
					if (scanPromiseRef.current !== null) await scanPromiseRef.current;
					if (deletePreselectRef.current) {
						for (const fp of scanFilesRef.current ?? []) {
							if (discoveredAtClick.has(fp)) continue;
							if (fileChoiceTouchedRef.current.has(fp)) continue;
							fileSelection.add(fp);
						}
					}
					await onDelete(targetId, { subagentIds: [...subagentIds], filePaths: [...fileSelection] }, capturedCurrent);
					deleteScanRef.current++;
					const controller = scanAbortRef.current;
					scanAbortRef.current = null;
					if (controller !== null && controller !== void 0) controller.abort();
					scanFilesRef.current = null;
					scanPromiseRef.current = null;
					setOpen(false);
					if (variant === "overlay") clearSessionDelete();
				} catch (reason) {
					setError(reason instanceof Error ? reason.message : String(reason));
				} finally {
					setDeleting(false);
				}
			};
			const toggleFile = (path) => {
				fileChoiceTouchedRef.current.add(path);
				setFilePaths((prev) => {
					const next = new Set(prev);
					if (next.has(path)) next.delete(path);
					else next.add(path);
					return next;
				});
			};
			/** 显式设置某个文件/文件夹的勾选（滑动多选共用；与 toggleFile 不同，不取反）。 */
			const setFilePathChecked = (path, mode) => {
				fileChoiceTouchedRef.current.add(path);
				setFilePaths((prev) => {
					if (prev.has(path) === mode) return prev;
					const next = new Set(prev);
					if (mode) next.add(path); else next.delete(path);
					return next;
				});
			};

			/** 滑动多选的行描述：单会话确认弹窗里的文件/文件夹。 */
			const dragRowForSinglePath = (path) => ({
				key: "path:" + path,
				selected: filePaths.has(path),
				applyMode: (mode) => { if (!deleting) setFilePathChecked(path, mode); },
			});
			// overlay 条目本身没有按钮：请求一到就打开弹窗，请求清空即卸载。
			(0, react.useEffect)(() => {
				if (variant !== "overlay") return;
				if (requestId === null) {
					setOpen(false);
					const controller = scanAbortRef.current;
					scanAbortRef.current = null;
					if (controller !== null && controller !== void 0) controller.abort();
					return;
				}
				void openConfirm();
				return () => {
					const controller = scanAbortRef.current;
					scanAbortRef.current = null;
					if (controller !== null && controller !== void 0) controller.abort();
				};
			}, [variant, requestId]);
			const deleteEntryOn = variant === "menu" ? deleteToggles.deleteInMenu : variant === "row" ? deleteToggles.deleteInSidebar : deleteToggles.deleteInHeader;
			if (variant === "overlay" ? requestId === null : !deleteEntryOn) return null;

			return (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, {
				children: [
					variant === "menu" ? (0, react_jsx_runtime.jsx)(MenuRow, {
						danger: true,
						separatorBefore: true,
						icon: (0, react_jsx_runtime.jsx)(primitive("IconTrashOutline16", "IconTrashOutlineRegular"), { size: 14 }),
						onSelect: () => {
							if (menuOpen !== void 0) menuOpen[1](false);
							requestSessionDelete(sessionId);
						},
						children: t("headerDelete")
					}) : 					variant === "overlay" ? null : (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: variant === "row" ? pcss.rowDelete : pcss.headerDelete,
						"aria-label": t("headerDelete"),
						title: t("headerDeleteHint"),
						onClick: () => requestSessionDelete(sessionId),
						children: (0, react_jsx_runtime.jsx)(primitive("IconTrashOutline16", "IconTrashOutlineRegular"), {})
					}),
					variant === "menu" ? null : (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.Modal, {
						open: open,
						onClose: () => closeDialog(),
						closeLabel: t("close"),
						title: t("headerDelete"),
						description: t("headerDeleteConfirm"),
						children: (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, {
							children: [
								error !== null && (0, react_jsx_runtime.jsx)("div", { className: pcss.error, role: "alert", children: error }),
						scanFailures > 0 && (0, react_jsx_runtime.jsx)("div", { style: { fontSize: 11, color: "var(--dsw-alias-state-error-primary)" }, role: "status", children: t("scanIncomplete").replace("{n}", String(scanFailures)) }),
								(0, react_jsx_runtime.jsxs)("div", {
									style: { display: "flex", flexDirection: "column", gap: 6, alignItems: "stretch", paddingTop: 8 },
									children: [
										deleteOptionRow({
											key: "subagents",
											field: "subagents",
											label: t("deleteCascade"),
											count: allSubagentIds.size,
											countText: t("optionCount").replace("{n}", String(allSubagentIds.size)),
											checked: deleteOptionChecked("subagents", deleteToggles.rememberDeleteOptions, allSubagentIds.size, subagentIds.size),
											warn: allSubagentIds.size > 0 && subagentIds.size === 0,
											warnHint: t("deleteWarnSubagents").replace("{n}", String(allSubagentIds.size)),
											disabled: deleting || allSubagentIds.size === 0,
											emptyHint: t("optionEmpty"),
											detailLabel: t("deleteDetail"),
											detailOpen: subagentDetailOpen,
											onDetail: () => setSubagentDetailOpen((v) => !v),
											onToggle: (on) => setSubagentIds(on ? new Set(allSubagentIds) : new Set())
										}),
										subagentDetailOpen && (0, react_jsx_runtime.jsxs)("div", {
											style: { width: "100%", display: "flex", flexDirection: "column", gap: 4, paddingLeft: 8, borderLeft: "2px solid var(--dsw-alias-border-l2)" },
											children: [
												(0, react_jsx_runtime.jsxs)("div", {
													style: { display: "flex", alignItems: "center", gap: 6, marginTop: 2 },
													children: [
														(0, react_jsx_runtime.jsx)("div", { style: { fontSize: 12, color: "var(--dsw-alias-label-primary)", fontWeight: 500 }, children: t("deleteDetailSubagents") }),
														allSubagentIds.size > 0 && (0, react_jsx_runtime.jsx)("span", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)" }, children: `（${allSubagentIds.size}）` })
													]
												}),
												(0, react_jsx_runtime.jsx)("div", {
													style: { maxHeight: 240, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 2 },
													children: allSubagentIds.size === 0 ? (0, react_jsx_runtime.jsx)("div", { key: "__none__", style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)" }, children: t("deleteDetailNone") }) : [...allSubagentIds].map((sid) => (0, react_jsx_runtime.jsxs)("label", {
														key: sid,
														style: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--dsw-alias-label-secondary)", cursor: "pointer", wordBreak: "break-all" },
														children: [
															(0, react_jsx_runtime.jsx)("input", { type: "checkbox", checked: subagentIds.has(sid), disabled: deleting, onChange: (e) => setSubagentIds((prev) => { const next = new Set(prev); if (e.target.checked) next.add(sid); else next.delete(sid); return next; }) }),
															(0, react_jsx_runtime.jsx)("span", { className: pcss.title, style: { flex: 1 }, children: byId[sid]?.title ?? shortId(sid) })
														]
													}))
												})
											]
										}),
										deleteOptionRow({
											key: "files",
											field: "files",
											label: t("deleteFiles"),
											count: allFiles.size,
											countText: detailLoading && allFiles.size === 0 ? t("optionCount").replace("{n}", "\u2026") : t("optionCount").replace("{n}", String(allFiles.size)),
											checked: deleteOptionChecked("files", deleteToggles.rememberDeleteOptions, allFiles.size, filePaths.size),
											disabled: deleting || allFiles.size === 0,
											emptyHint: t("optionEmpty"),
											detailLabel: t("deleteDetail"),
											detailOpen: filesDetailOpen,
											onDetail: () => setFilesDetailOpen((v) => !v),
											onToggle: (on) => { deletePreselectRef.current = false; fileChoiceTouchedRef.current = new Set(); setFilePaths(on ? new Set(allFiles) : new Set()); }
										}),
										filesDetailOpen && (0, react_jsx_runtime.jsxs)("div", {
											style: { width: "100%", display: "flex", flexDirection: "column", gap: 4, paddingLeft: 8, borderLeft: "2px solid var(--dsw-alias-border-l2)" },
											children: [
												(0, react_jsx_runtime.jsxs)("div", {
													style: { display: "flex", alignItems: "center", gap: 10, marginTop: 2 },
													children: [
														(0, react_jsx_runtime.jsx)("div", { style: { fontSize: 12, color: "var(--dsw-alias-label-primary)", fontWeight: 500, lineHeight: "18px" }, children: t("deleteDetailFiles") }),
														(0, react_jsx_runtime.jsxs)("label", {
															style: { display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "var(--dsw-alias-label-tertiary)", cursor: "pointer", lineHeight: "18px", marginTop: 2 },
															children: [
																(0, react_jsx_runtime.jsx)("input", { type: "checkbox", checked: showFilePaths, onChange: (e) => setShowFilePaths(e.target.checked), style: { cursor: "pointer", margin: 0 } }),
																t("showPaths")
															]
														})
													]
												}),
												(0, react_jsx_runtime.jsx)("div", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)", marginBottom: 2 }, children: t("deleteDetailFilesNote") }),
												allFiles.size === 0 && allDirs.size === 0 ? (0, react_jsx_runtime.jsx)("div", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)" }, children: detailLoading ? t("loading") : t("deleteDetailNone") }) : (() => {
													// 树形分组：文件归入其父目录（可整删的文件夹节点展开显示内部文件）
													const fileGroups = new Map();
													const directFiles = [];
													for (const fp of [...allFiles]) {
														const parent = dirOf(fp);
														if (allDirs.has(parent)) {
															const list = fileGroups.get(parent) ?? [];
															list.push(fp);
															fileGroups.set(parent, list);
														} else {
															directFiles.push(fp);
														}
													}
													const dragOrder = [];
													for (const dir of [...allDirs]) {
														dragOrder.push(dragRowForSinglePath(dir));
														if (expandedFileDirs.has(dir)) for (const fp of (fileGroups.get(dir) ?? [])) dragOrder.push(dragRowForSinglePath(fp));
													}
													for (const fp of directFiles) dragOrder.push(dragRowForSinglePath(fp));
													singleDragOrderRef.current = dragOrder;
													return (0, react_jsx_runtime.jsx)("div", {
														style: { maxHeight: 240, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", gap: 2 },
														children: (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [[...allDirs].map((dir) => (0, react_jsx_runtime.jsxs)("div", {
															key: dir,
															style: { display: "contents" },
															children: [
																(0, react_jsx_runtime.jsxs)("label", {
																	// 与文件行完全同款：label.selectAll（同高同样式，杜绝间距差异）
																	className: pcss.selectAll,
																	onContextMenu: (event) => pathMenu.openPathMenu(event, dir),
																	onMouseDown: (event) => beginRowDrag(fileDrag, event, dragRowForSinglePath(dir), true, singleDragOrderRef.current),
																	onMouseEnter: () => enterRowDrag(fileDrag, dragRowForSinglePath(dir)),
																	onClick: (event) => clickFolderRow(fileDrag, event, () => setExpandedFileDirs((prev) => { const next = new Set(prev); if (next.has(dir)) next.delete(dir); else next.add(dir); return next; })),
																	children: [(0, react_jsx_runtime.jsx)("input", { type: "checkbox", checked: filePaths.has(dir), disabled: deleting, onChange: (e) => setFilePaths((prev) => { const next = new Set(prev); if (e.target.checked) next.add(dir); else next.delete(dir); return next; }) }), (0, react_jsx_runtime.jsx)("button", {
																		type: "button",
																		"aria-expanded": expandedFileDirs.has(dir),
																		"aria-label": expandedFileDirs.has(dir) ? t("subagentCollapse") : t("subagentExpand"),
																		style: { border: "none", background: "none", padding: 0, cursor: "pointer", display: "inline-flex", alignItems: "center", flex: "none" },
																		onClick: (e) => { e.stopPropagation(); setExpandedFileDirs((prev) => { const next = new Set(prev); if (next.has(dir)) next.delete(dir); else next.add(dir); return next; }); },
																		children: (0, react_jsx_runtime.jsx)("span", { style: { display: "inline-flex", transform: expandedFileDirs.has(dir) ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.15s ease" }, children: (0, react_jsx_runtime.jsx)(primitive("IconTriangleRightFill14", "IconTriangleRightFillRegular"), {}) })
																	}), (0, react_jsx_runtime.jsxs)("span", { className: pcss.title, title: dir, style: { display: "flex", alignItems: "baseline" }, children: [(0, react_jsx_runtime.jsx)("span", { style: { flex: "none" }, children: "📁 " }), showFilePaths ? (0, react_jsx_runtime.jsx)(PathText, { path: dir }) : (0, react_jsx_runtime.jsx)("span", { className: pcss.pathText, title: dir, children: baseName(dir) }), (0, react_jsx_runtime.jsx)("span", { style: { flex: "none" }, children: `（${fileGroups.get(dir)?.length ?? 0}）` })] })]
																}),
																expandedFileDirs.has(dir) && (0, react_jsx_runtime.jsx)("div", {
																	style: { display: "flex", flexDirection: "column", gap: 2, paddingLeft: 22 },
																	children: (fileGroups.get(dir) ?? []).map((fp) => (0, react_jsx_runtime.jsxs)("label", {
																		key: fp,
																		style: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--dsw-alias-label-secondary)", cursor: "pointer" },
																		onContextMenu: (event) => pathMenu.openPathMenu(event, fp),
																		onMouseDown: (event) => beginRowDrag(fileDrag, event, dragRowForSinglePath(fp), false, singleDragOrderRef.current),
																		onMouseEnter: () => enterRowDrag(fileDrag, dragRowForSinglePath(fp)),
																		onClick: (event) => clickFileRow(fileDrag, event),
																		children: [(0, react_jsx_runtime.jsx)("input", { type: "checkbox", checked: filePaths.has(fp), disabled: deleting, onChange: () => toggleFile(fp) }), (0, react_jsx_runtime.jsx)("span", { className: pcss.pathText, title: fp, children: showFilePaths ? relativeFilePath(fp, fileRelRoots) : baseName(fp) })]
																		}))
																})
															]
														})), directFiles.map((fp) => (0, react_jsx_runtime.jsxs)("label", {
															key: fp,
															style: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--dsw-alias-label-secondary)", cursor: "pointer" },
															onContextMenu: (event) => pathMenu.openPathMenu(event, fp),
															onMouseDown: (event) => beginRowDrag(fileDrag, event, dragRowForSinglePath(fp), false, singleDragOrderRef.current),
															onMouseEnter: () => enterRowDrag(fileDrag, dragRowForSinglePath(fp)),
															onClick: (event) => clickFileRow(fileDrag, event),
															children: [(0, react_jsx_runtime.jsx)("input", { type: "checkbox", checked: filePaths.has(fp), disabled: deleting, onChange: () => toggleFile(fp) }), (0, react_jsx_runtime.jsx)("span", { className: pcss.pathText, title: fp, children: showFilePaths ? relativeFilePath(fp, fileRelRoots) : baseName(fp) })]
															}))] })
													});
												})()
											]
										})
									]
								})
							]
						}),
						footer: (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, {
							children: [
								(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
									variant: "outline",
									disabled: deleting,
									onClick: () => closeDialog(),
									children: t("cancel")
								}),
								(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
									variant: "outline",
									className: pcss.dangerButton,
									disabled: deleting,
									onClick: () => void confirmDelete(),
									children: deleting ? t("deleting") : t("deleteConfirm")
								})
							]
						})
					}),
					pathMenu.pathMenuElement
				]
			});
		}
		/** Refresh the client catalogues after a mutation. The Session controller still
 * exposes refresh(); the Workspace service now pushes its model from the Host
 * and dropped refresh(), so it is called only where a deployment still has one. */
async function refreshClientCatalogues(ctx) {
	if (typeof ctx.sessions?.refresh === "function") await ctx.sessions.refresh();
	if (typeof ctx.workspaces?.refresh === "function") await ctx.workspaces.refresh();
}
function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NS, { zh, en }), "dsh-archived-sessions: dictionaries");
			// 插件重新挂载（HMR / 页面刷新）时补一次基线刷新：客户端 store 可能还留着
			// 已经删掉的会话，而 refresh 是单飞的，越早拉一次越不容易留幽灵行。
			ctx.effect(() => {
				const timer = setTimeout(() => {
					// 先取回宿主进程级的已删除名单（跨标签页/刷新的权威来源），再拉会话基线
					void syncDeletedSessionIdsFromHost();
					Promise.resolve(refreshClientCatalogues(ctx)).catch(() => { /* best-effort */ });
				}, 600);
				return () => clearTimeout(timer);
			}, "dsh-archived-sessions: initial catalogue refresh");
			const t = ctx.locale.bind(NS);
			// 重新挂载（热更新或依赖重启）时复位开关与落地状态，免得沿用上一轮残留。
			adoptDeleteToggles(void 0);
			publishDeleteConfigState({ status: "loading", writable: false, saving: false, error: null });
			// Clear the transient "saved" notice when the plugin is unmounted/reloaded.
			ctx.effect(() => () => {
				if (deleteConfigNoticeTimer !== null) {
					clearTimeout(deleteConfigNoticeTimer);
					deleteConfigNoticeTimer = null;
				}
			}, "dsh-archived-sessions: settings notice timer");
			// 删除入口开关 = host Config 里四个 volatile() 字段，走官方 settings 文档。
			// configForms is owned by the sibling ui-settings plugin: bind it directly
			// when already present, otherwise wait for the service with ctx.inject so
			// this plugin still loads when ui-settings is disabled.
			const markConfigUnavailable = () => {
				publishDeleteConfigState({ status: "unavailable", writable: false, saving: false });
				deleteToggleWriter = (field, on) => {
					adoptDeleteToggles({ ...getDeleteToggles(), [field]: on });
					publishDeleteConfigState({ saving: false, error: { code: "unavailable" } });
				};
			};
			const bindConfigForm = (form, ownerCtx) => {
				if (form === void 0 || typeof form.getSnapshot !== "function") return false;
				const sync = () => {
					const snapshot = form.getSnapshot();
					adoptDeleteToggles(snapshot.value);
					publishDeleteConfigState({ status: snapshot.status ?? "loading", writable: snapshot.writable === true, saving: false });
				};
				sync();
				ownerCtx.effect(() => form.subscribe(sync), "dsh-archived-sessions: delete toggles");
				deleteToggleWriter = (field, on) => {
					// 先乐观改内存，再写宿主；写失败会把原因显示在设置页底部。
					adoptDeleteToggles({ ...getDeleteToggles(), [field]: on });
					publishDeleteConfigState({ saving: true, error: null });
					let pending;
					try { pending = form.set(field, on); }
					catch (reason) { publishDeleteConfigState({ saving: false, error: { code: "refused", message: writeFailureText(reason) } }); return; }
					Promise.resolve(pending).then((accepted) => {
						if (accepted !== true) { publishDeleteConfigState({ saving: false, error: { code: "refused" } }); return; }
						publishDeleteConfigState({ saving: false, error: null });
						flashDeleteConfigSaved();
					}, (reason) => {
						publishDeleteConfigState({ saving: false, error: { code: "refused", message: writeFailureText(reason) } });
					});
				};
				return true;
			};
			markConfigUnavailable();
			const directForms = clientConfigForms(ctx);
			const directForm = directForms !== void 0 && typeof directForms.get === "function" ? directForms.get(DELETE_CONFIG_ID) : void 0;
			if (!bindConfigForm(directForm, ctx) && typeof ctx.inject === "function") {
				ctx.inject(["configForms"], (configCtx) => {
					configCtx.effect(() => {
						const forms = clientConfigForms(configCtx);
						const form = forms !== void 0 && typeof forms.get === "function" ? forms.get(DELETE_CONFIG_ID) : void 0;
						if (!bindConfigForm(form, configCtx)) markConfigUnavailable();
						return () => { markConfigUnavailable(); };
					}, "dsh-archived-sessions: optional configForms binding");
				});
			}

			ctx.slots.inject("settings.section", () => ctx.slots.register({
				name: "settings.section",
				id: "archived-sessions",
				order: 200,
				label: () => t("nav"),
				locale: NS,
				inject: () => ({
					refresh: () => refreshClientCatalogues(ctx),
					captureCurrentSession: () => captureMainViewSession(ctx),
					leaveDeletedSession: (ids, captured) => { void leaveDeletedCurrentSession(ctx, ids, captured); }
				})
			}, ArchivedSessionsSection));
			// 会话头部操作区的删除按钮：官方 rc.8 侧边栏行菜单（⋮）只硬编码
			// 重命名/分叉/归档，没有"删除会话"且不暴露插件注入点；会话头部操作区
			// （conversation.session.header.actions）是官方 slot（scope: session，
			// 组件自动接收 sessionId），本插件在此提供删除入口——发布后任何导入本
			// 插件的部署都能获得删除能力。删除走 /archived/api/delete（与设置面板
			// 同一 API，含 running 409 保护与 0.1.5 的 live 会话清理）。
			ctx.slots.inject("conversation.session.header.actions", () => ctx.slots.register({
				name: "conversation.session.header.actions",
				id: "archived-sessions-delete",
				order: 300,
				locale: NS
			}, (props) => DeleteSessionAction({
				...props,
				captureCurrentSession: () => captureMainViewSession(ctx),
				onDelete: async (sessionId, options = {}, capturedCurrent) => {
					// options: { subagentIds, filePaths } —— 与设置面板删除一致，
					// 空数组=不级联/不删文件，非空=细粒度删除（走 host 的 filePaths 分支）
					try {
						await api("delete", { sessionId, ...options }, { timeoutMs: MUTATION_TIMEOUT_MS });
						// 宿主已确认删除：登记下来，客户端 store 的残留立刻从列表消失
						const removedIds = [sessionId, ...(Array.isArray(options?.subagentIds) ? options.subagentIds : [])];
						markDeletedSessionIds(removedIds);
						// 删的是主视图里的会话 → 切到新会话（保留新会话里未发送的草稿）
						void leaveDeletedCurrentSession(ctx, removedIds, capturedCurrent);
					} finally {
						// Refresh even when the delete failed part-way: the row may be gone.
						try { await refreshClientCatalogues(ctx); } catch { /* best-effort */ }
						scheduleSettleRefresh(ctx);
					}
				}
			})));
			// 侧边栏会话行的悬停按钮条（官方 slot）：order 300 排在官方 archive(100)/pin(200) 之后，
			// 也就是「…」按钮右边的最末位。复用头部同一个确认弹窗，只是换成行内 16px 变体。
			ctx.slots.inject("sidebar.workspaces.session.row.action", () => ctx.slots.register({
				name: "sidebar.workspaces.session.row.action",
				id: "archived-sessions-delete",
				order: 300,
				locale: NS
			}, (props) => DeleteSessionAction({
				...props,
				variant: "row",
				captureCurrentSession: () => captureMainViewSession(ctx),
				onDelete: async (sessionId, options = {}, capturedCurrent) => {
					try {
						await api("delete", { sessionId, ...options }, { timeoutMs: MUTATION_TIMEOUT_MS });
						// 宿主已确认删除：登记下来，客户端 store 的残留立刻从列表消失
						const removedIds = [sessionId, ...(Array.isArray(options?.subagentIds) ? options.subagentIds : [])];
						markDeletedSessionIds(removedIds);
						// 删的是主视图里的会话 → 切到新会话（保留新会话里未发送的草稿）
						void leaveDeletedCurrentSession(ctx, removedIds, capturedCurrent);
					} finally {
						// Refresh even when the delete failed part-way: the row may be gone.
						try { await refreshClientCatalogues(ctx); } catch { /* best-effort */ }
						scheduleSettleRefresh(ctx);
					}
				}
			})));
			// 侧边栏会话行「…」菜单里的删除项（官方 slot）：order 450 落在官方 archive(400) 之后，
			// separatorBefore 把它与官方那组隔开；点它先收菜单，再向 overlay 弹窗登记请求。
			ctx.slots.inject("sidebar.workspaces.session.menu.item", () => ctx.slots.register({
				name: "sidebar.workspaces.session.menu.item",
				id: "archived-sessions-delete",
				order: 460,
				locale: NS
			}, (props) => DeleteSessionAction({
				...props,
				variant: "menu",
				captureCurrentSession: () => captureMainViewSession(ctx),
				onDelete: async (sessionId, options = {}, capturedCurrent) => {
					try {
						await api("delete", { sessionId, ...options }, { timeoutMs: MUTATION_TIMEOUT_MS });
						// 宿主已确认删除：登记下来，客户端 store 的残留立刻从列表消失
						const removedIds = [sessionId, ...(Array.isArray(options?.subagentIds) ? options.subagentIds : [])];
						markDeletedSessionIds(removedIds);
						// 删的是主视图里的会话 → 切到新会话（保留新会话里未发送的草稿）
						void leaveDeletedCurrentSession(ctx, removedIds, capturedCurrent);
					} finally {
						// Refresh even when the delete failed part-way: the row may be gone.
						try { await refreshClientCatalogues(ctx); } catch { /* best-effort */ }
						scheduleSettleRefresh(ctx);
					}
				}
			})));
			// 确认弹窗本体放进 shell.overlay（frame 级浮层）：菜单项会随菜单一起卸载，
			// 弹窗若长在菜单里就会跟着消失（官方 rename/archive 同款做法）。overlay 的
			// standardProps 自带 useSessions，所以弹窗照旧能读到会话投影。
			ctx.slots.inject("shell.overlay", () => ctx.slots.register({
				name: "shell.overlay",
				id: "archived-sessions-delete-confirm",
				order: 200,
				locale: NS
			}, (props) => DeleteSessionAction({
				...props,
				variant: "overlay",
				captureCurrentSession: () => captureMainViewSession(ctx),
				onDelete: async (sessionId, options = {}, capturedCurrent) => {
					try {
						await api("delete", { sessionId, ...options }, { timeoutMs: MUTATION_TIMEOUT_MS });
						// 宿主已确认删除：登记下来，客户端 store 的残留立刻从列表消失
						const removedIds = [sessionId, ...(Array.isArray(options?.subagentIds) ? options.subagentIds : [])];
						markDeletedSessionIds(removedIds);
						// 删的是主视图里的会话 → 切到新会话（保留新会话里未发送的草稿）
						void leaveDeletedCurrentSession(ctx, removedIds, capturedCurrent);
					} finally {
						// Refresh even when the delete failed part-way: the row may be gone.
						try { await refreshClientCatalogues(ctx); } catch { /* best-effort */ }
						scheduleSettleRefresh(ctx);
					}
				}
			})));
		}
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
