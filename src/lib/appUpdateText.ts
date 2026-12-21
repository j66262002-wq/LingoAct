const labels = {
  '檢查更新': ['Check for updates', '检查更新', 'アップデートを確認'],
  '桌面程式': ['Desktop app', '桌面程序', 'デスクトップアプリ'],
  '這個安裝版本請到 GitHub 下載更新。': ['Download updates for this installation from GitHub.', '这个安装版本请到 GitHub 下载更新。', 'このインストールの更新版は GitHub からダウンロードしてください。'],
  '正在檢查桌面程式…': ['Checking the desktop app…', '正在检查桌面程序…', 'アプリの更新を確認しています…'],
  '下載完成後，LingoAct 會關閉、覆蓋原資料夾的程式檔並重開。你的 .env 會保留。': [
    'After downloading, LingoAct will close, replace the app files in this folder, and reopen. Your .env file will be kept.',
    '下载完成后，LingoAct 会关闭、覆盖原文件夹中的程序文件并重新启动。你的 .env 会保留。',
    'ダウンロード後、LingoAct を閉じて同じフォルダー内のアプリを更新し、再起動します。.env は保持されます。',
  ],
  '下載完成後會開啟 DMG。請依畫面把新版拖到「應用程式」。': [
    'The DMG will open after downloading. Drag the new app to Applications.',
    '下载完成后会打开 DMG。请把新版拖到「应用程序」。',
    'ダウンロード後に DMG が開きます。新しいアプリを「アプリケーション」にドラッグしてください。',
  ],
  '正在下載及驗證…': ['Downloading and verifying…', '正在下载和验证…', 'ダウンロードと検証を実行中…'],
  '下載並更新': ['Download and update', '下载并更新', 'ダウンロードして更新'],
  '下載並開啟 DMG': ['Download and open DMG', '下载并打开 DMG', 'ダウンロードして DMG を開く'],
  '你是最新版': ['You have the latest version', '你是最新版', '最新版をお使いです'],
  '課堂後端': ['Classroom backend', '课堂后端', '授業用バックエンド'],
  '正在檢查課堂功能…': ['Checking classroom features…', '正在检查课堂功能…', '授業機能の更新を確認しています…'],
  '課堂後端已是最新版': ['The classroom backend is up to date', '课堂后端已是最新版', '授業用バックエンドは最新版です'],
  '拍照描述': ['Photo description', '拍照描述', '写真を撮って説明'],
  '自訂測驗': ['Custom quiz', '自定义测验', 'AIクイズ'],
  '將更新目前使用的 Supabase 專案': ['Supabase project to update', '将更新当前使用的 Supabase 项目', '更新する Supabase プロジェクト'],
  '此專案尚未記錄更新版本。完成這次更新後，LingoAct 會記住專案的課堂功能版本。': [
    'This project has no update record yet. LingoAct will record its classroom version after this update.',
    '此项目还没有更新记录。完成这次更新后，LingoAct 会记录项目的课堂功能版本。',
    'このプロジェクトには更新記録がありません。今回の更新後に授業機能のバージョンが記録されます。',
  ],
  '前往 Supabase 建立存取權杖': ['Create an access token in Supabase', '前往 Supabase 创建访问令牌', 'Supabase でアクセストークンを作成'],
  '，選擇上方的專案。': [' and select the project shown above.', '，选择上方的项目。', 'し、上に表示されたプロジェクトを選びます。'],
  '授予 Edge Functions 寫入權限。': ['Grant write access to Edge Functions.', '授予 Edge Functions 写入权限。', 'Edge Functions の書き込み権限を付与します。'],
  '這次也需授予資料庫查詢權限。': ['This update also requires database query access.', '这次也需要授予数据库查询权限。', '今回はデータベースのクエリ権限も必要です。'],
  '貼上權杖後按「更新課堂功能」。權杖僅供本次更新使用。': [
    'Paste the token and click “Update classroom features.” LingoAct uses the token only for this update.',
    '粘贴令牌后点击「更新课堂功能」。令牌仅用于本次更新。',
    'トークンを貼り付け、「授業機能を更新」を押します。トークンは今回の更新にのみ使われます。',
  ],
  '原有課堂、學生作答和 API 金鑰會保留。': ['Existing classes, student responses, and API keys will be kept.', '现有课堂、学生答案和 API 密钥会保留。', '授業、学習者の回答、API キーは保持されます。'],
  '更新課堂功能': ['Update classroom features', '更新课堂功能', '授業機能を更新'],
  '正在更新課堂功能…': ['Updating classroom features…', '正在更新课堂功能…', '授業機能を更新しています…'],
  '課堂功能已更新。': ['Classroom features are up to date.', '课堂功能已更新。', '授業機能を更新しました。'],
  '重新檢查': ['Check again', '重新检查', '再確認'],
  '已開啟安裝映像。請將新版 LingoAct 拖到「應用程式」，取代舊版後重新開啟。': [
    'The disk image is open. Drag LingoAct to Applications, replace the old app, then reopen it.',
    '已打开安装映像。请将新版 LingoAct 拖到「应用程序」，替换旧版后重新打开。',
    'DMG を開きました。LingoAct を「アプリケーション」にドラッグし、旧版を置き換えてから開き直してください。',
  ],
  '下載驗證完成。LingoAct 將關閉、更新原資料夾，再重新開啟。': [
    'Download verified. LingoAct will close, update the current folder, and reopen.',
    '下载验证完成。LingoAct 将关闭、更新原文件夹，再重新打开。',
    'ダウンロードを検証しました。LingoAct を閉じて同じフォルダーに更新し、再起動します。',
  ],
  '請先在「課堂紀錄與進行中的課」結束目前的課堂，再安裝更新。': [
    'End the current class from Class History and Active Classes before updating.',
    '请先在「课堂记录与进行中的课」结束当前课堂，再安装更新。',
    '「授業履歴と進行中の授業」から授業を終了してから更新してください。',
  ],
} as const satisfies Record<string, readonly [string, string, string]>

export function appUpdateText(language: string, text: string) {
  const translation = labels[text as keyof typeof labels]
  return (language === 'en' ? translation?.[0] : language === 'zh-CN' ? translation?.[1] : language === 'ja' ? translation?.[2] : null) ?? text
}
