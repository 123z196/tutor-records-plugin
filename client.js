window.__ModuleLoader__.load({
  id: '@local/tutor-records',
  factory(require) {
    'use strict'

    const React = require('react')
    const h = React.createElement

    const NS = 'tutorRecords'
    const PANEL_ID = 'tutor-records'
    const ENDPOINT = '/tutor-records'
    const PLAN_ENDPOINT = '/tutor-records/plan'
    const PREP_ENDPOINT = '/tutor-records/prep'
    const PREP_GENERATE_ENDPOINT = '/tutor-records/prep/generate'
    const COMMUTE_ENDPOINT = '/tutor-records/commute'
    const MAP_TOOLS_CONFIG_ENDPOINT = '/dsh-map-tools/config'
    const ADDRESS_BOOK_ENDPOINT = '/tutor-records/address-book'
    const SCHEDULE_ENDPOINT = '/tutor-records/schedule'
    const DEFAULT_COMMON_ADDRESS = '某高校校区'
    const COMMUTE_RECOMMEND_LIMIT_SECONDS = 60 * 60
    const NEW_STUDENT_OPTION = '__new_student__'
    const MAX_STUDENT_LENGTH = 80
    const MAX_LESSON_SECTION_LENGTH = 3000
    const MAX_NEXT_PLAN_LENGTH = 300
    const MAX_PREP_SUBJECT_LENGTH = 80
    const MAX_PREP_VERSION_LENGTH = 80
    const MAX_PREP_CHAPTER_LENGTH = 200
    const CUSTOM_TEXTBOOK = '__custom__'
    const GRADE_OPTIONS = [
      ['1', 'grade1'],
      ['2', 'grade2'],
      ['3', 'grade3'],
      ['4', 'grade4'],
      ['5', 'grade5'],
      ['6', 'grade6'],
      ['7', 'grade7'],
      ['8', 'grade8'],
      ['9', 'grade9'],
    ]
    const GRADE_SUBJECTS = {
      1: ['语文', '数学', '道德与法治', '科学', '音乐', '美术', '体育与健康', '劳动'],
      2: ['语文', '数学', '道德与法治', '科学', '音乐', '美术', '体育与健康', '劳动'],
      3: ['语文', '数学', '英语', '道德与法治', '科学', '信息技术', '音乐', '美术', '体育与健康', '劳动'],
      4: ['语文', '数学', '英语', '道德与法治', '科学', '信息技术', '音乐', '美术', '体育与健康', '劳动'],
      5: ['语文', '数学', '英语', '道德与法治', '科学', '信息技术', '音乐', '美术', '体育与健康', '劳动'],
      6: ['语文', '数学', '英语', '道德与法治', '科学', '信息技术', '音乐', '美术', '体育与健康', '劳动'],
      7: ['语文', '数学', '英语', '道德与法治', '历史', '地理', '生物', '信息技术', '音乐', '美术', '体育与健康', '劳动'],
      8: ['语文', '数学', '英语', '道德与法治', '历史', '地理', '生物', '物理', '信息技术', '音乐', '美术', '体育与健康', '劳动'],
      9: ['语文', '数学', '英语', '道德与法治', '历史', '物理', '化学', '信息技术', '音乐', '美术', '体育与健康', '劳动'],
    }
    const GENERIC_VERSIONS = ['人教版', '北师大版', '苏教版', '沪教版', '外研版']
    const SUBJECT_VERSIONS = {
      语文: ['统编版（人教版）', '人教版', '北师大版', '苏教版'],
      数学: ['人教版', '北师大版', '苏教版', '青岛版', '西师大版', '沪教版', '浙教版'],
      英语: ['人教版', '外研版', '译林版', '沪教版', '冀教版', '仁爱版', '北师大版'],
      道德与法治: ['统编版（人教版）', '人教版'],
      历史: ['统编版（人教版）', '人教版'],
      地理: ['人教版', '湘教版', '商务星球版', '粤教版', '中图版'],
      生物: ['人教版', '北师大版', '苏教版', '济南版', '冀少版'],
      物理: ['人教版', '北师大版', '沪科版', '苏科版', '教科版', '鲁科版'],
      化学: ['人教版', '鲁教版', '沪教版', '科粤版'],
      科学: ['教科版', '人教版', '苏教版', '青岛版', '湘教版'],
      信息技术: ['人教版', '浙教版', '粤教版', '闽教版'],
      音乐: ['人教版', '人音版', '湘文艺版', '花城版'],
      美术: ['人教版', '人美版', '湘美版', '岭南版'],
      体育与健康: ['人教版', '华东师大版'],
      劳动: ['人教版', '北师大版'],
    }

    const zh = {
      panel: '家教工作台',
      title: '家教工作台',
      subtitle: '上课记录、针对性备课、通勤评估与每周日程，全部整合在一起；记录仍按学生保存在本机。',
      newRecord: '新增记录',
      studentLabel: '学生姓名',
      studentPlaceholder: '例如：张三',
      studentHint: '从“学生姓名”下拉选择已有学生，或选“新增学生”后输入新姓名。',
      lessonTimeLabel: '上课时间',
      lessonTimeHint: '可以直接输入，也可以点击右侧按钮选择日期和时间。',
      requiredLessonTime: '请选择上课时间。',
      feedbackGroup: '课后反馈',
      contentLabel: '上课内容',
      contentPlaceholder: '例如：一次函数的图像与性质',
      requiredContent: '请填写上课内容。',
      statusLabel: '上课状态',
      statusPlaceholder: '例如：听课认真，画图还不太熟练',
      requiredStatus: '请填写上课状态。',
      summaryLabel: '课堂总结',
      summaryPlaceholder: '例如：图像画得不好，下次课继续练习',
      requiredSummary: '请填写课堂总结。',
      nextPlan: '下次课计划',
      nextPlanOptional: '下次课计划（可选）',
      nextPlanPlaceholder: '点击旁边的“下次课计划”按钮自动生成，也可以手动填写。',
      nextPlanHint: '点击旁边的“下次课计划”会用当前默认模型，根据上课内容和本次薄弱点生成不超过 300 字的精简计划；生成时反馈内容会发送给模型服务，生成后可继续修改。',
      generatingPlan: '正在生成…',
      planGenerated: '已生成下次课计划，可以继续修改后保存。',
      planFailed: '生成下次课计划失败。',
      save: '保存记录',
      saving: '正在保存…',
      edit: '编辑',
      delete: '删除',
      editRecord: '编辑记录',
      saveEdit: '保存修改',
      cancel: '取消',
      deleteConfirm: '确定删除这条记录吗？删除后无法恢复。',
      deleting: '正在删除…',
      savedEdit: '记录已更新。',
      deleted: '记录已删除。',
      editFailed: '更改记录失败。',
      deleteFailed: '删除记录失败。',
      loading: '正在读取记录…',
      retry: '重试',
      studentsLabel: '学生',
      recordsTitle: '学生记录',
      recordsFor: '{name}的记录',
      count: '共 {count} 条',
      sortNote: '按上课时间，最新在前',
      empty: '还没有记录。填写学生姓名、上课时间和三部分反馈后点击“保存记录”。',
      directoryLabel: '保存目录：',
      pathUnavailable: '读取后显示',
      saved: '已保存到本地文件。',
      loadFailed: '读取记录失败。',
      saveFailed: '保存记录失败。',
      requiredStudent: '请输入学生姓名。',
      malformedRecord: '无法识别这一行的格式',
      tabRecords: '上课记录',
      tabPrep: '针对性备课',
      tabCommute: '通勤评估',
      areasLabel: '功能区域',
      grade1: '一年级',
      grade2: '二年级',
      grade3: '三年级',
      grade4: '四年级',
      grade5: '五年级',
      grade6: '六年级',
      grade7: '七年级',
      grade8: '八年级',
      grade9: '九年级',
      customOption: '其他（自定义）',
      prepTitle: '针对性备课',
      prepIntro: '选择学生和教材信息，根据最近上课记录生成针对薄弱点的备课方案。',
      prepGradeLabel: '年级',
      prepSubjectLabel: '学科',
      prepVersionLabel: '教材版本',
      prepChapterLabel: '下次新章节',
      prepChapterPlaceholder: '例如：第二单元 除数是一位数的除法',
      prepCustomSubjectLabel: '自定义学科',
      prepCustomSubjectPlaceholder: '请输入学科名称',
      prepCustomVersionLabel: '自定义教材版本',
      prepCustomVersionPlaceholder: '请输入教材版本',
      prepHint: '生成时会读取该学生最近 5 条上课记录，并把记录反馈、年级、学科、版本和章节发送给当前默认模型；生成结果在点击“保存方案”前不会写入磁盘。',
      generatePrep: '生成备课方案',
      prepGenerating: '正在生成备课方案…',
      prepRequiredStudent: '请选择学生。',
      prepRequiredSubject: '请选择或填写学科。',
      prepRequiredVersion: '请选择或填写教材版本。',
      prepRequiredChapter: '请填写下次新章节。',
      prepNoStudents: '还没有学生。请先在“上课记录”中添加一条记录。',
      prepNoRecordHint: '该学生暂无上课记录，无法生成新的备课方案。请先在“上课记录”中添加反馈。',
      prepRecordsLoading: '正在读取学生记录…',
      prepLoading: '正在读取备课方案…',
      prepLoadFailed: '读取备课方案失败。',
      prepPreviewTitle: '备课方案预览',
      prepPreviewMeta: '{student} · {grade} · {subject} · {version} · {chapter}',
      prepPlanMeta: '{grade} · {subject} · {version}',
      prepSourceNote: '参考最近 {count} 条上课记录',
      savePrep: '保存方案',
      prepSaving: '正在保存方案…',
      prepSaved: '备课方案已保存。',
      prepSavedButton: '已保存',
      prepSaveFailed: '保存备课方案失败。',
      prepGenerateFailed: '生成备课方案失败。',
      prepSavedTitle: '已保存的备课方案',
      prepCount: '共 {count} 份',
      prepEmpty: '这个学生还没有已保存的备课方案。',
      prepEmptyAll: '还没有已保存的备课方案。',
      prepSavedFor: '{name}的备课方案',
      prepDirectoryLabel: '备课方案保存目录：',
      weakPointsLabel: '最近薄弱点',
      reviewLabel: '针对薄弱点的复习与练习',
      newChapterLabel: '新章节知识点',
      classPracticeLabel: '随堂练习',
      homeworkLabel: '课后作业',
      editPrep: '编辑备课方案',
      savePrepEdit: '保存备课修改',
      prepEditSaved: '备课方案已更新。',
      prepEditFailed: '更改备课方案失败。',
      deletePrepConfirm: '确定删除这份备课方案吗？删除后无法恢复。',
      prepDeleting: '正在删除…',
      prepDeleted: '备课方案已删除。',
      prepDeleteFailed: '删除备课方案失败。',
      commuteTitle: '通勤评估',
      commuteIntro: '输入出发地和目的地，对比步行、骑行、驾车和公交的预计时长。',
      commuteOriginLabel: '出发地',
      commuteDestinationLabel: '目的地',
      commutePlaceholder: '地址或经纬度，例如：116.397,39.909',
      commuteHint: '支持地址或“经度,纬度”坐标。中文地址解析和公交路线需要可用的高德 amapKey；缺少时可在结果中直接填写。结果不会写入学生记录。',
      commuteButton: '评估通勤',
      commuteBusy: '正在查询四种路线…',
      commuteRequiredOrigin: '请填写出发地。',
      commuteRequiredDestination: '请填写目的地。',
      commuteFailed: '通勤评估失败。',
      commuteWalking: '步行',
      commuteBicycling: '骑行',
      commuteDriving: '驾车',
      commuteTransit: '公交',
      commuteFastest: '最快',
      commuteDurationUnknown: '时长未知',
      commuteMinutes: '约 {minutes} 分钟',
      commuteKm: '{distance} 公里',
      commuteM: '{distance} 米',
      commuteProviderAmap: '高德',
      commuteProviderOsrm: '免费 OSRM',
      commuteProviderUnknown: '未知来源',
      commuteProviderLine: '数据来源：{provider}',
      commuteAmapNeededTitle: '需要配置高德 amapKey',
      commuteAmapNeededBody: '公交路线和中文地址解析需要可用的高德 amapKey。请在下面填写高德“Web 服务”类型的 Key，保存后会写入本机 dsh-map-tools 配置并立即重试。没有 Key 时，也可以用“经度,纬度”测试步行、骑行和驾车；公交仍需 Key。如果已填写 Key 仍失败，请确认 Key 是“Web 服务”类型且配额正常。',
      commuteAmapApply: '申请高德 Key',
      commuteAmapApplyHint: '在高德开放平台创建应用，选择“Web 服务”类型。',
      commuteAmapKeyLabel: '高德 Web 服务 Key',
      commuteAmapKeyPlaceholder: '粘贴高德 Web 服务 Key',
      commuteAmapKeyHint: 'Key 只保存到本机 dsh-map-tools 配置，不会写入学生记录，也不会回显。',
      commuteSaveKey: '保存 Key 并重试',
      commuteSavingKey: '正在保存 Key…',
      commuteAmapKeyRequired: '请先填写高德 Key。',
      commuteKeySaveFailed: '保存高德 Key 失败。请检查 dsh-map-tools 插件是否已启用，或到插件设置中配置。',
      commuteKeySaved: '高德 Key 已保存，正在重试…',
      commuteGeocodeTitle: '地址解析',
      commuteGeocodeSuccess: '{label}：{formatted}（{lng}, {lat}）',
      commuteGeocodeInline: '{label}：{coords}',
      commuteGeocodeFailure: '{label}解析失败：{error}',
      commuteGeocodeBlocked: '地址解析失败，未查询路线。',
      commuteNoSuccess: '四种方式都没有返回可用结果，请检查输入或地图插件配置。',
      commuteResultTitle: '通勤对比',
      commuteResultMeta: '{origin} → {destination}',
      commuteFastestLine: '最快：{mode}，{duration}',
      commuteNoDuration: '暂无可比较的时长',
      weakPointFieldLabel: '本次薄弱点',
      weakPointPlaceholder: '例如：应用题等量关系还不熟练',
      requiredWeakPoint: '请填写本次薄弱点。',
      legacyFeedbackLabel: '旧版反馈',
      existingStudentLabel: '已有学生',
      selectStudentPlaceholder: '选择已有学生',
      newStudentOption: '新增学生…',
      newStudentLabel: '新学生姓名',
      filterStudentLabel: '按学生筛选历史记录',
      prepRecentTitle: '最近上课内容与薄弱点',
      prepRecentHint: '生成备课方案时会参考这些记录。',
      prepRecentEmpty: '该学生还没有可用的上课记录。',
      prepWeakPointFallback: '旧记录没有单独的薄弱点，以下使用旧反馈：',
      prepLegacyWeakPointsLabel: '旧版方案薄弱点',
      prepPracticeLabel: '随堂练习与课后作业',
      prepCopy: '一键复制',
      prepCopied: '备课方案已复制。',
      prepCopyFailed: '复制失败，请手动选择内容复制。',
      commuteStudentLabel: '选择学生（可选）',
      commuteStudentPlaceholder: '选择学生，自动带出地址',
      commuteNoStudentAddress: '该学生还没有保存地址。填写目的地后点击“保存学生地址”，或评估一次即可记住。',
      commuteSaveStudentAddress: '保存学生地址',
      commuteAddressSaved: '学生地址已保存。',
      commuteAddressSaveFailed: '保存学生地址失败。',
      commuteAddressLoadFailed: '读取常用地址失败，仍可手动填写。',
      commuteCommonAddressHint: '常用地址会记住“某高校校区”；选择学生时自动填入其地址。',
      commuteVerdictGo: '建议前往：最快单程约 {minutes} 分钟（{mode}）。',
      commuteVerdictNo: '不建议前往：最快单程约 {minutes} 分钟（{mode}）。',
      commuteVerdictNoDuration: '暂时无法判断是否建议前往：没有可用的时长。',
      commuteVerdictUnavailable: '暂不建议前往：没有可用路线。',
      commuteVerdictNote: '该建议以最快单程 60 分钟为界，仅供参考。',
      tabSchedule: '每周日程',
      scheduleTitle: '每周家教日程',
      scheduleListTitle: '每周安排',
      scheduleIntro: '记录每周固定上课的星期、时间和学生。',
      scheduleWeekdayLabel: '星期',
      scheduleTimeLabel: '时间',
      scheduleStudentLabel: '学生',
      scheduleAdd: '添加日程',
      scheduleEmpty: '还没有日程。选择星期、时间和学生后点击“添加日程”。',
      scheduleLoading: '正在读取每周日程…',
      scheduleLoadFailed: '读取每周日程失败。',
      scheduleSaveFailed: '保存每周日程失败。',
      scheduleDeleteFailed: '删除日程失败。',
      scheduleRequired: '请选择星期、时间和学生。',
      scheduleSaved: '日程已保存。',
      scheduleDeleted: '日程已删除。',
      scheduleCount: '共 {count} 条',
      weekday1: '星期一',
      weekday2: '星期二',
      weekday3: '星期三',
      weekday4: '星期四',
      weekday5: '星期五',
      weekday6: '星期六',
      weekday7: '星期日',
    }

    const en = {
      panel: 'Tutoring workbench',
      title: 'Tutoring workbench',
      subtitle: 'Lesson records, tailored lesson preparation, commute estimates, and a weekly schedule in one place. Records stay local and are grouped by student.',
      newRecord: 'New record',
      studentLabel: 'Student name',
      studentPlaceholder: 'e.g. Zhang San',
      studentHint: 'Choose an existing student from the Student name dropdown, or choose New student and type a name.',
      lessonTimeLabel: 'Lesson time',
      lessonTimeHint: 'Type a date and time, or use the picker on the right.',
      requiredLessonTime: 'Choose a lesson time.',
      feedbackGroup: 'Lesson feedback',
      contentLabel: 'Lesson content',
      contentPlaceholder: 'e.g. Graphs and properties of linear functions',
      requiredContent: 'Enter lesson content.',
      statusLabel: 'Student engagement',
      statusPlaceholder: 'e.g. Attentive, but still needs practice graphing',
      requiredStatus: 'Describe the student’s engagement.',
      summaryLabel: 'Lesson summary',
      summaryPlaceholder: 'e.g. Graphing needs work; practice again next lesson',
      requiredSummary: 'Write a lesson summary.',
      nextPlan: 'Next lesson plan',
      nextPlanOptional: 'Next lesson plan (optional)',
      nextPlanPlaceholder: 'Use the Next lesson plan button beside this field to generate it, or type it yourself.',
      nextPlanHint: 'The Next lesson plan button beside this field uses the current default model to generate a plan of up to 300 characters from the lesson content and key weak point. Generating sends that feedback to the model service. You can edit the plan afterward.',
      generatingPlan: 'Generating…',
      planGenerated: 'Generated the next lesson plan. Edit it if needed, then save.',
      planFailed: 'Could not generate the next lesson plan.',
      save: 'Save record',
      saving: 'Saving…',
      edit: 'Edit',
      delete: 'Delete',
      editRecord: 'Edit record',
      saveEdit: 'Save changes',
      cancel: 'Cancel',
      deleteConfirm: 'Delete this record? This cannot be undone.',
      deleting: 'Deleting…',
      savedEdit: 'Record updated.',
      deleted: 'Record deleted.',
      editFailed: 'Could not update the record.',
      deleteFailed: 'Could not delete the record.',
      loading: 'Loading records…',
      retry: 'Retry',
      studentsLabel: 'Students',
      recordsTitle: 'Student records',
      recordsFor: 'Records for {name}',
      count: 'Records: {count}',
      sortNote: 'Newest lesson first',
      empty: 'No records yet. Enter a student, lesson time, and all three feedback sections, then choose Save record.',
      directoryLabel: 'Saved folder: ',
      pathUnavailable: 'Appears after records load',
      saved: 'Saved to the local file.',
      loadFailed: 'Could not load records.',
      saveFailed: 'Could not save the record.',
      requiredStudent: 'Enter a student name.',
      malformedRecord: 'This line does not match the record format',
      tabRecords: 'Lesson records',
      tabPrep: 'Lesson preparation',
      tabCommute: 'Commute',
      areasLabel: 'Sections',
      grade1: 'Grade 1',
      grade2: 'Grade 2',
      grade3: 'Grade 3',
      grade4: 'Grade 4',
      grade5: 'Grade 5',
      grade6: 'Grade 6',
      grade7: 'Grade 7',
      grade8: 'Grade 8',
      grade9: 'Grade 9',
      customOption: 'Other (custom)',
      prepTitle: 'Lesson preparation',
      prepIntro: 'Choose a student and textbook information, then generate a plan focused on recent weak points.',
      prepGradeLabel: 'Grade',
      prepSubjectLabel: 'Subject',
      prepVersionLabel: 'Textbook edition',
      prepChapterLabel: 'Next chapter',
      prepChapterPlaceholder: 'e.g. Unit 2: Division with a one-digit divisor',
      prepCustomSubjectLabel: 'Custom subject',
      prepCustomSubjectPlaceholder: 'Enter the subject name',
      prepCustomVersionLabel: 'Custom textbook edition',
      prepCustomVersionPlaceholder: 'Enter the textbook edition',
      prepHint: 'Generating reads the student’s five most recent lesson records and sends their feedback, grade, subject, edition, and chapter to the current default model. The result is not written to disk until you choose Save plan.',
      generatePrep: 'Generate preparation plan',
      prepGenerating: 'Generating preparation plan…',
      prepRequiredStudent: 'Choose a student.',
      prepRequiredSubject: 'Choose or enter a subject.',
      prepRequiredVersion: 'Choose or enter a textbook edition.',
      prepRequiredChapter: 'Enter the next chapter.',
      prepNoStudents: 'No students yet. Add a record in Lesson records first.',
      prepNoRecordHint: 'This student has no lesson records, so a new preparation plan cannot be generated. Add feedback in Lesson records first.',
      prepRecordsLoading: 'Loading student records…',
      prepLoading: 'Loading preparation plans…',
      prepLoadFailed: 'Could not load preparation plans.',
      prepPreviewTitle: 'Preparation plan preview',
      prepPreviewMeta: '{student} · {grade} · {subject} · {version} · {chapter}',
      prepPlanMeta: '{grade} · {subject} · {version}',
      prepSourceNote: 'Based on {count} recent lesson records',
      savePrep: 'Save plan',
      prepSaving: 'Saving plan…',
      prepSaved: 'Preparation plan saved.',
      prepSavedButton: 'Saved',
      prepSaveFailed: 'Could not save the preparation plan.',
      prepGenerateFailed: 'Could not generate the preparation plan.',
      prepSavedTitle: 'Saved preparation plans',
      prepCount: '{count} saved',
      prepEmpty: 'This student has no saved preparation plans.',
      prepEmptyAll: 'No preparation plans have been saved yet.',
      prepSavedFor: 'Preparation plans for {name}',
      prepDirectoryLabel: 'Preparation plans folder: ',
      weakPointsLabel: 'Recent weak points',
      reviewLabel: 'Review and practice for weak points',
      newChapterLabel: 'New chapter knowledge points',
      classPracticeLabel: 'In-class practice',
      homeworkLabel: 'Homework',
      editPrep: 'Edit preparation plan',
      savePrepEdit: 'Save plan changes',
      prepEditSaved: 'Preparation plan updated.',
      prepEditFailed: 'Could not update the preparation plan.',
      deletePrepConfirm: 'Delete this preparation plan? This cannot be undone.',
      prepDeleting: 'Deleting…',
      prepDeleted: 'Preparation plan deleted.',
      prepDeleteFailed: 'Could not delete the preparation plan.',
      commuteTitle: 'Commute estimates',
      commuteIntro: 'Enter an origin and destination to compare walking, bicycling, driving, and transit times.',
      commuteOriginLabel: 'Origin',
      commuteDestinationLabel: 'Destination',
      commutePlaceholder: 'Address or coordinates, e.g. 116.397,39.909',
      commuteHint: 'Addresses or "longitude,latitude" coordinates are accepted. Chinese address lookup and transit require a working Amap amapKey; if it is missing, you can enter one directly in the result. Results are not written to student records.',
      commuteButton: 'Estimate commute',
      commuteBusy: 'Checking all four routes…',
      commuteRequiredOrigin: 'Enter an origin.',
      commuteRequiredDestination: 'Enter a destination.',
      commuteFailed: 'Could not estimate the commute.',
      commuteWalking: 'Walking',
      commuteBicycling: 'Bicycling',
      commuteDriving: 'Driving',
      commuteTransit: 'Transit',
      commuteFastest: 'Fastest',
      commuteDurationUnknown: 'Duration unknown',
      commuteMinutes: 'about {minutes} min',
      commuteKm: '{distance} km',
      commuteM: '{distance} m',
      commuteProviderAmap: 'Amap',
      commuteProviderOsrm: 'Free OSRM',
      commuteProviderUnknown: 'Unknown source',
      commuteProviderLine: 'Source: {provider}',
      commuteAmapNeededTitle: 'Amap amapKey required',
      commuteAmapNeededBody: 'Transit and Chinese address lookup require a working Amap amapKey. Enter a “Web service” key below; it is saved to the local dsh-map-tools configuration and the commute is retried immediately. Without a key you can still test walking, bicycling, and driving with "longitude,latitude" coordinates; transit still needs the key. If a key is already configured and it still fails, check that it is a “Web service” key with available quota.',
      commuteAmapApply: 'Get an Amap key',
      commuteAmapApplyHint: 'Create an app on the Amap platform and choose the “Web service” key type.',
      commuteAmapKeyLabel: 'Amap Web service key',
      commuteAmapKeyPlaceholder: 'Paste the Amap Web service key',
      commuteAmapKeyHint: 'The key is saved only to the local dsh-map-tools configuration. It is not written to student records or shown again.',
      commuteSaveKey: 'Save key and retry',
      commuteSavingKey: 'Saving key…',
      commuteAmapKeyRequired: 'Enter the Amap key first.',
      commuteKeySaveFailed: 'Could not save the Amap key. Check that dsh-map-tools is enabled, or configure it in the plugin settings.',
      commuteKeySaved: 'Amap key saved. Retrying…',
      commuteGeocodeTitle: 'Address lookup',
      commuteGeocodeSuccess: '{label}: {formatted} ({lng}, {lat})',
      commuteGeocodeInline: '{label}: {coords}',
      commuteGeocodeFailure: '{label} lookup failed: {error}',
      commuteGeocodeBlocked: 'Address lookup failed; routes were not queried.',
      commuteNoSuccess: 'None of the four modes returned a usable result. Check the input or the map plugin configuration.',
      commuteResultTitle: 'Commute comparison',
      commuteResultMeta: '{origin} → {destination}',
      commuteFastestLine: 'Fastest: {mode}, {duration}',
      commuteNoDuration: 'No comparable duration',
      weakPointFieldLabel: 'Key weak point',
      weakPointPlaceholder: 'e.g. Still unsure how to set up equations for word problems',
      requiredWeakPoint: 'Enter the key weak point.',
      legacyFeedbackLabel: 'Legacy feedback',
      existingStudentLabel: 'Existing student',
      selectStudentPlaceholder: 'Choose an existing student',
      newStudentOption: 'New student…',
      newStudentLabel: 'New student name',
      filterStudentLabel: 'Filter history by student',
      prepRecentTitle: 'Recent lesson content and weak points',
      prepRecentHint: 'Generation uses these recent records.',
      prepRecentEmpty: 'This student has no usable lesson records yet.',
      prepWeakPointFallback: 'This old record has no separate weak point; the old feedback is used below:',
      prepLegacyWeakPointsLabel: 'Legacy plan weak points',
      prepPracticeLabel: 'In-class practice and homework',
      prepCopy: 'Copy plan',
      prepCopied: 'Preparation plan copied.',
      prepCopyFailed: 'Copy failed; select the text manually.',
      commuteStudentLabel: 'Student (optional)',
      commuteStudentPlaceholder: 'Choose a student to fill their address',
      commuteNoStudentAddress: 'This student has no saved address yet. Enter a destination and choose Save student address, or run an estimate to remember it.',
      commuteSaveStudentAddress: 'Save student address',
      commuteAddressSaved: 'Student address saved.',
      commuteAddressSaveFailed: 'Could not save the student address.',
      commuteAddressLoadFailed: 'Could not load saved addresses; manual input still works.',
      commuteCommonAddressHint: 'Common addresses include “某高校校区”; choosing a student fills their saved address.',
      commuteVerdictGo: 'Recommended: about {minutes} min one way (fastest: {mode}).',
      commuteVerdictNo: 'Not recommended: about {minutes} min one way (fastest: {mode}).',
      commuteVerdictNoDuration: 'Cannot recommend yet: no usable duration.',
      commuteVerdictUnavailable: 'Not recommended right now: no usable route.',
      commuteVerdictNote: 'The suggestion uses a 60-minute fastest one-way cutoff and is for reference only.',
      tabSchedule: 'Weekly schedule',
      scheduleTitle: 'Weekly tutoring schedule',
      scheduleListTitle: 'Weekly lessons',
      scheduleIntro: 'Keep the weekday, time, and student for regular weekly lessons.',
      scheduleWeekdayLabel: 'Weekday',
      scheduleTimeLabel: 'Time',
      scheduleStudentLabel: 'Student',
      scheduleAdd: 'Add lesson',
      scheduleEmpty: 'No schedule entries yet. Choose a weekday, time, and student, then choose Add lesson.',
      scheduleLoading: 'Loading weekly schedule…',
      scheduleLoadFailed: 'Could not load the weekly schedule.',
      scheduleSaveFailed: 'Could not save the weekly schedule.',
      scheduleDeleteFailed: 'Could not delete the schedule entry.',
      scheduleRequired: 'Choose a weekday, time, and student.',
      scheduleSaved: 'Schedule entry saved.',
      scheduleDeleted: 'Schedule entry deleted.',
      scheduleCount: '{count} entries',
      weekday1: 'Monday',
      weekday2: 'Tuesday',
      weekday3: 'Wednesday',
      weekday4: 'Thursday',
      weekday5: 'Friday',
      weekday6: 'Saturday',
      weekday7: 'Sunday',
    }

    const dictionaries = { zh, en }

    function dateTimeInputValue(date) {
      const pad = (value) => String(value).padStart(2, '0')
      return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
    }

    function currentDateTimeInputValue() {
      return dateTimeInputValue(new Date())
    }

    function storedTimestampToInputValue(timestamp) {
      const match = /^(\d{4}-\d{2}-\d{2})(?: (\d{2}:\d{2}))?$/.exec(
        typeof timestamp === 'string' ? timestamp : '',
      )
      if (match === null) return ''
      return `${match[1]}T${match[2] ?? '00:00'}`
    }

    function errorText(error, fallback) {
      if (error !== null && typeof error === 'object' && typeof error.message === 'string') {
        const message = error.message.trim()
        if (message === '' || message === fallback || message === 'Invalid response') return fallback
        if (message.startsWith('HTTP ') || message === 'Failed to fetch' || message.includes('NetworkError')) {
          return `${fallback} (${message})`
        }
        return message
      }
      return fallback
    }

    async function requestJson(url, options) {
      const response = await fetch(url, {
        credentials: 'same-origin',
        cache: 'no-store',
        ...options,
      })

      let payload = null
      try {
        payload = await response.json()
      } catch (error) {
        payload = null
      }

      if (!response.ok) {
        const message = payload !== null && typeof payload === 'object' && typeof payload.error === 'string'
          ? payload.error
          : `HTTP ${response.status}`
        throw new Error(message)
      }
      if (payload === null || typeof payload !== 'object') {
        throw new Error('Invalid response')
      }
      return payload
    }

    function listRecords(signal) {
      return requestJson(ENDPOINT, { signal })
    }

    function addRecord(input) {
      return requestJson(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      })
    }

    function updateRecord(input) {
      return requestJson(ENDPOINT, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      })
    }

    function deleteRecord(input) {
      return requestJson(ENDPOINT, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      })
    }

    function generateNextPlan(input) {
      return requestJson(PLAN_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      })
    }

    function listPreps(signal) {
      return requestJson(PREP_ENDPOINT, { signal })
    }

    function generatePrep(input) {
      return requestJson(PREP_GENERATE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      })
    }

    function savePrep(input) {
      return requestJson(PREP_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      })
    }

    function updatePrep(input) {
      return requestJson(PREP_ENDPOINT, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      })
    }

    function deletePrep(input) {
      return requestJson(PREP_ENDPOINT, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      })
    }

    function evaluateCommute(input) {
      return requestJson(COMMUTE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      })
    }

    function saveMapToolsKey(amapKey) {
      return requestJson(MAP_TOOLS_CONFIG_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider: 'amap', amapKey }),
      })
    }

    function listAddressBook(signal) {
      return requestJson(ADDRESS_BOOK_ENDPOINT, { signal })
    }

    function saveAddressBook(book) {
      return requestJson(ADDRESS_BOOK_ENDPOINT, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(book),
      })
    }

    function listSchedule(signal) {
      return requestJson(SCHEDULE_ENDPOINT, { signal })
    }

    function saveSchedule(schedule) {
      return requestJson(SCHEDULE_ENDPOINT, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(schedule),
      })
    }

    function normalizeAddressBookResponse(data) {
      const commonAddresses = Array.isArray(data?.commonAddresses)
        ? data.commonAddresses
          .filter(address => typeof address === 'string' && address.trim() !== '')
          .map(address => address.trim())
        : []
      if (!commonAddresses.includes(DEFAULT_COMMON_ADDRESS)) {
        commonAddresses.unshift(DEFAULT_COMMON_ADDRESS)
      }
      if (commonAddresses[0] !== DEFAULT_COMMON_ADDRESS) {
        const index = commonAddresses.indexOf(DEFAULT_COMMON_ADDRESS)
        if (index > 0) {
          commonAddresses.splice(index, 1)
          commonAddresses.unshift(DEFAULT_COMMON_ADDRESS)
        }
      }
      const studentAddresses = {}
      if (
        data?.studentAddresses !== null
        && typeof data?.studentAddresses === 'object'
        && !Array.isArray(data.studentAddresses)
      ) {
        for (const [name, address] of Object.entries(data.studentAddresses)) {
          if (typeof name === 'string' && typeof address === 'string' && address.trim() !== '') {
            studentAddresses[name] = address.trim()
          }
        }
      }
      return { commonAddresses, studentAddresses }
    }

    async function copyTextToClipboard(text) {
      if (
        typeof navigator !== 'undefined'
        && navigator.clipboard !== undefined
        && typeof navigator.clipboard.writeText === 'function'
      ) {
        try {
          await navigator.clipboard.writeText(text)
          return true
        } catch {
          // Some embedded webviews deny the async clipboard API; fall through.
        }
      }
      if (typeof document === 'undefined') throw new Error('clipboard unavailable')
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      const copied = document.execCommand('copy')
      document.body.removeChild(textarea)
      if (!copied) throw new Error('copy command failed')
      return true
    }

    function prepPracticeContent(plan) {
      const parts = []
      if (typeof plan.classPractice === 'string' && plan.classPractice.trim() !== '') {
        parts.push(plan.classPractice.trim())
      }
      if (typeof plan.homework === 'string' && plan.homework.trim() !== '') {
        parts.push(plan.homework.trim())
      }
      return parts.join('\n\n')
    }

    function buildPrepCopyText(t, plan) {
      const sections = []
      if (typeof plan.weakPoints === 'string' && plan.weakPoints.trim() !== '') {
        sections.push(`${t('prepLegacyWeakPointsLabel')}\n${plan.weakPoints.trim()}`)
      }
      if (typeof plan.review === 'string' && plan.review.trim() !== '') {
        sections.push(`${t('reviewLabel')}\n${plan.review.trim()}`)
      }
      if (typeof plan.newChapter === 'string' && plan.newChapter.trim() !== '') {
        sections.push(`${t('newChapterLabel')}\n${plan.newChapter.trim()}`)
      }
      const practice = prepPracticeContent(plan)
      if (practice !== '') {
        sections.push(`${t('prepPracticeLabel')}\n${practice}`)
      }
      return sections.join('\n\n')
    }

    function recordWeakPointDisplay(record) {
      if (record !== null && typeof record === 'object') {
        if (typeof record.weakPoint === 'string' && record.weakPoint.trim() !== '') {
          return { text: record.weakPoint.trim(), legacy: false }
        }
        const legacy = [
          typeof record.lessonSummary === 'string' ? record.lessonSummary.trim() : '',
          typeof record.lessonStatus === 'string' ? record.lessonStatus.trim() : '',
        ].filter(part => part !== '')
        if (legacy.length > 0) return { text: legacy.join('\n'), legacy: true }
      }
      return { text: '', legacy: false }
    }

    function recentPrepRecordsForDisplay(records) {
      if (!Array.isArray(records)) return []
      return records
        .filter(record => record !== null && typeof record === 'object' && record.valid !== false)
        .filter(record => (
          (typeof record.lessonContent === 'string' && record.lessonContent.trim() !== '')
          || (typeof record.weakPoint === 'string' && record.weakPoint.trim() !== '')
          || (typeof record.lessonStatus === 'string' && record.lessonStatus.trim() !== '')
          || (typeof record.lessonSummary === 'string' && record.lessonSummary.trim() !== '')
          || (typeof record.nextPlan === 'string' && record.nextPlan.trim() !== '')
        ))
        .slice(0, 5)
    }

    function scheduleWeekdayKey(weekday) {
      const number = Number(weekday)
      return number >= 1 && number <= 7 ? `weekday${number}` : ''
    }

    function sortScheduleEntries(entries) {
      return entries.slice().sort((left, right) => (
        Number(left.weekday) - Number(right.weekday)
        || String(left.time).localeCompare(String(right.time))
        || String(left.student).localeCompare(String(right.student), 'zh')
      ))
    }

    function SidebarIcon({ size }) {
      const edge = typeof size === 'number' && size > 0 ? size : 16
      return h('svg', {
        width: edge,
        height: edge,
        viewBox: '0 0 24 24',
        fill: 'none',
        'aria-hidden': true,
        focusable: 'false',
      },
      h('g', { transform: 'translate(0.75 0)' },
        h('rect', {
          x: 6.25, y: 3.25, width: 12.5, height: 17.5, rx: 2,
          stroke: 'currentColor', strokeWidth: 1.6,
        }),
        h('path', {
          d: 'M3.75 7.75H6.25M3.75 12H6.25M3.75 16.25H6.25',
          stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round',
        }),
        h('path', {
          d: 'M9.25 8.5H16M9.25 12H16M9.25 15.5H13.25',
          stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round',
        })))
    }

    const pageCss = `
      .tutor-page {
        flex: 1;
        min-height: 0;
        box-sizing: border-box;
        height: 100%;
        overflow-y: auto;
        padding: 0 clamp(20px, 4vw, 48px) 48px;
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
      }
      .tutor-shell {
        width: 100%;
        max-width: 920px;
        margin: 0 auto;
      }
      .tutor-header {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding-top: 28px;
      }
      html[data-platform="darwin"] .tutor-header {
        padding-top: calc(28px + var(--dsh-frame-top-clearance, 0px));
      }
      .tutor-title {
        margin: 0;
        font-size: 20px;
        font-weight: 500;
        line-height: 28px;
      }
      .tutor-subtitle {
        margin: 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 13px;
        line-height: 20px;
      }
      .tutor-card {
        display: flex;
        flex-direction: column;
        gap: 16px;
        box-sizing: border-box;
        margin-top: 24px;
        padding: 20px;
        border: 0.5px solid var(--dsw-alias-border-l1);
        border-radius: 12px;
        background: var(--dsw-alias-bg-layer-1);
      }
      .tutor-form-title {
        margin: 0;
        font-size: 15px;
        font-weight: 500;
        line-height: 22px;
      }
      .tutor-field {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .tutor-feedback-group {
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-width: 0;
      }
      .tutor-group-title {
        color: var(--dsw-alias-label-primary);
        font-size: 13px;
        font-weight: 500;
        line-height: 20px;
      }
      .tutor-hint {
        margin: -2px 0 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
      }
      .tutor-label {
        color: var(--dsw-alias-label-primary);
        font-size: 13px;
        font-weight: 500;
        line-height: 20px;
      }
      .tutor-label-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .tutor-label-actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
      .tutor-inline-button {
        flex: none;
        height: 26px;
        padding: 0 9px;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: var(--dsw-radius-md, 8px);
        background: transparent;
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
        font-size: 12px;
        line-height: 18px;
        cursor: pointer;
      }
      .tutor-inline-button:disabled {
        cursor: not-allowed;
        opacity: 0.45;
      }
      .tutor-inline-button:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      @media (hover: hover) {
        .tutor-inline-button:hover:not(:disabled) {
          background: var(--dsw-alias-interactive-bg-hover);
        }
      }
      .tutor-counter {
        flex: none;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
        font-variant-numeric: tabular-nums;
      }
      .tutor-input,
      .tutor-textarea {
        box-sizing: border-box;
        width: 100%;
        min-width: 0;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: var(--dsw-radius-md, 8px);
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        padding: 8px 10px;
        font: inherit;
        font-size: 14px;
        line-height: 22px;
      }
      .tutor-input {
        height: 36px;
      }
      .tutor-textarea {
        min-height: 84px;
        resize: vertical;
      }
      .tutor-input::placeholder,
      .tutor-textarea::placeholder {
        color: var(--dsw-alias-label-secondary);
      }
      .tutor-input:focus-visible,
      .tutor-textarea:focus-visible {
        border-color: var(--dsw-alias-brand-primary);
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 1px;
      }
      .tutor-actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px;
      }
      .tutor-save {
        height: 36px;
        padding: 0 16px;
        border: none;
        border-radius: var(--dsw-radius-md, 8px);
        background: var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary));
        color: var(--dsw-alias-label-primary-foreground, var(--dsw-alias-bg-base));
        font-family: inherit;
        font-size: 14px;
        line-height: 22px;
        cursor: pointer;
      }
      .tutor-save:disabled {
        cursor: not-allowed;
        opacity: 0.45;
      }
      .tutor-save:focus-visible,
      .tutor-secondary:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      .tutor-secondary {
        flex: none;
        height: 32px;
        padding: 0 12px;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: var(--dsw-radius-md, 8px);
        background: transparent;
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
        font-size: 13px;
        line-height: 20px;
        cursor: pointer;
      }
      @media (hover: hover) {
        .tutor-save:hover:not(:disabled) {
          background: var(--dsw-alias-button-primary-hover, var(--dsw-alias-brand-primary));
        }
        .tutor-secondary:hover:not(:disabled) {
          background: var(--dsw-alias-interactive-bg-hover);
        }
      }
      .tutor-notice {
        margin: 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 13px;
        line-height: 20px;
      }
      .tutor-notice[data-tone="success"] {
        color: var(--dsw-alias-state-success-primary);
      }
      .tutor-notice[data-tone="error"] {
        color: var(--dsw-alias-state-error-primary);
      }
      .tutor-path {
        margin: 12px 0 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
        overflow-wrap: anywhere;
      }
      .tutor-path code {
        color: inherit;
        font-family: var(--dsh-font-family-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
        font-size: 12px;
      }
      .tutor-records-section {
        margin-top: 28px;
      }
      .tutor-section-head {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 12px;
      }
      .tutor-section-title {
        margin: 0;
        font-size: 15px;
        font-weight: 500;
        line-height: 22px;
      }
      .tutor-count {
        flex: none;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
      }
      .tutor-section-meta {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 4px 10px;
      }
      .tutor-sort-note {
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
      }
      .tutor-student-list {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 0 0 14px;
        padding: 0;
      }
      .tutor-student-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        max-width: 100%;
        min-height: 30px;
        padding: 4px 10px;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: 999px;
        background: transparent;
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
        font-size: 13px;
        line-height: 18px;
        text-align: left;
        cursor: pointer;
      }
      .tutor-student-chip[aria-pressed="true"] {
        border-color: var(--dsw-alias-brand-primary);
        background: var(--dsw-alias-interactive-bg-hover);
        font-weight: 500;
      }
      .tutor-student-chip:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      .tutor-student-chip:disabled {
        cursor: not-allowed;
        opacity: 0.45;
      }
      .tutor-chip-name {
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .tutor-chip-count {
        flex: none;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
        font-variant-numeric: tabular-nums;
      }
      @media (hover: hover) {
        .tutor-student-chip:hover:not(:disabled) {
          background: var(--dsw-alias-interactive-bg-hover);
        }
      }
      .tutor-state,
      .tutor-empty {
        box-sizing: border-box;
        margin: 0;
        padding: 28px 16px;
        border: 0.5px dashed var(--dsw-alias-border-l2);
        border-radius: 10px;
        color: var(--dsw-alias-label-secondary);
        font-size: 13px;
        line-height: 20px;
        text-align: center;
      }
      .tutor-failure {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        box-sizing: border-box;
        margin-bottom: 12px;
        padding: 12px 14px;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-state-error-primary);
        font-size: 13px;
        line-height: 20px;
      }
      .tutor-failure p {
        margin: 0;
      }
      .tutor-records {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .tutor-record {
        box-sizing: border-box;
        padding: 14px 16px;
        border: 0.5px solid var(--dsw-alias-border-l1);
        border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1);
      }
      .tutor-record-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 16px;
      }
      .tutor-record-name {
        min-width: 0;
        overflow-wrap: anywhere;
        font-size: 14px;
        font-weight: 500;
        line-height: 22px;
      }
      .tutor-record-date {
        flex: none;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .tutor-record-section {
        margin-top: 10px;
      }
      .tutor-record-label {
        display: block;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        font-weight: 500;
        line-height: 18px;
      }
      .tutor-record-content {
        margin: 2px 0 0;
        color: var(--dsw-alias-label-primary);
        font-size: 14px;
        line-height: 22px;
        overflow-wrap: anywhere;
        white-space: pre-wrap;
      }
      .tutor-record-actions {
        display: flex;
        justify-content: flex-end;
        gap: 14px;
        margin-top: 12px;
      }
      .tutor-text-button {
        padding: 0;
        border: none;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font-family: inherit;
        font-size: 12px;
        line-height: 18px;
        cursor: pointer;
      }
      .tutor-text-button[data-danger="true"] {
        color: var(--dsw-alias-state-error-primary);
      }
      .tutor-text-button:disabled {
        cursor: not-allowed;
        opacity: 0.45;
      }
      .tutor-text-button:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      @media (hover: hover) {
        .tutor-text-button:hover:not(:disabled) {
          color: var(--dsw-alias-label-primary);
        }
        .tutor-text-button[data-danger="true"]:hover:not(:disabled) {
          color: var(--dsw-alias-state-error-primary);
        }
      }
      .tutor-record-editor {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .tutor-delete-confirm {
        margin-top: 12px;
        padding-top: 12px;
        border-top: 0.5px solid var(--dsw-alias-border-l1);
        color: var(--dsw-alias-state-error-primary);
        font-size: 13px;
        line-height: 20px;
      }
      .tutor-delete-confirm p {
        margin: 0 0 10px;
      }
      .tutor-danger {
        height: 32px;
        padding: 0 12px;
        border: 0.5px solid var(--dsw-alias-state-error-primary);
        border-radius: var(--dsw-radius-md, 8px);
        background: transparent;
        color: var(--dsw-alias-state-error-primary);
        font-family: inherit;
        font-size: 13px;
        line-height: 20px;
        cursor: pointer;
      }
      .tutor-danger:disabled {
        cursor: not-allowed;
        opacity: 0.45;
      }
      .tutor-danger:focus-visible {
        outline: 2px solid var(--dsw-alias-state-error-primary);
        outline-offset: 2px;
      }
      @media (hover: hover) {
        .tutor-danger:hover:not(:disabled) {
          background: var(--dsw-alias-interactive-bg-hover);
        }
      }
      .tutor-record-notice {
        display: block;
        margin: 0 0 12px;
      }
      .tutor-tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 20px;
        padding: 3px;
        border: 0.5px solid var(--dsw-alias-border-l1);
        border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1);
      }
      .tutor-tab {
        flex: 1 1 auto;
        min-height: 34px;
        padding: 6px 14px;
        border: none;
        border-radius: 8px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font-family: inherit;
        font-size: 13px;
        line-height: 20px;
        cursor: pointer;
      }
      .tutor-tab[aria-pressed="true"] {
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        font-weight: 500;
      }
      .tutor-tab:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      @media (hover: hover) {
        .tutor-tab:hover[aria-pressed="false"] {
          background: var(--dsw-alias-interactive-bg-hover);
        }
      }
      .tutor-tab-panel[hidden] {
        display: none;
      }
      .tutor-form-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
        align-items: start;
      }
      .tutor-field-wide {
        grid-column: 1 / -1;
      }
      .tutor-prep-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 10px;
        margin: 4px 0 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
      }
      .tutor-callout {
        display: flex;
        flex-direction: column;
        gap: 4px;
        margin: 0 0 12px;
        padding: 12px 14px;
        border: 0.5px solid var(--dsw-alias-border-l2);
        border-radius: 10px;
        background: var(--dsw-alias-bg-base);
      }
      .tutor-callout strong {
        color: var(--dsw-alias-label-primary);
        font-size: 13px;
        font-weight: 500;
        line-height: 20px;
      }
      .tutor-callout p {
        margin: 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
      }
      .tutor-callout a {
        color: var(--dsw-alias-brand-primary);
        text-decoration: underline;
        text-underline-offset: 2px;
      }
      .tutor-callout a:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      .tutor-geocode {
        margin: 0 0 12px;
        padding: 10px 12px;
        border: 0.5px solid var(--dsw-alias-border-l1);
        border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1);
      }
      .tutor-geocode-title {
        margin: 0 0 4px;
        color: var(--dsw-alias-label-primary);
        font-size: 13px;
        font-weight: 500;
        line-height: 20px;
      }
      .tutor-geocode-line {
        margin: 2px 0 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
        overflow-wrap: anywhere;
        white-space: pre-wrap;
      }
      .tutor-geocode-line[data-tone="error"] {
        color: var(--dsw-alias-state-error-primary);
      }
      .tutor-filter-field {
        max-width: 320px;
        margin-top: 4px;
      }
      .tutor-prep-recent {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 12px;
        border: 0.5px solid var(--dsw-alias-border-l1);
        border-radius: 10px;
        background: var(--dsw-alias-bg-base);
      }
      .tutor-prep-recent-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .tutor-prep-recent-item {
        padding: 8px 10px;
        border: 0.5px solid var(--dsw-alias-border-l1);
        border-radius: 8px;
        background: var(--dsw-alias-bg-layer-1);
      }
      .tutor-prep-recent-date {
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
      }
      .tutor-prep-recent-line {
        margin: 2px 0 0;
        color: var(--dsw-alias-label-primary);
        font-size: 13px;
        line-height: 20px;
        overflow-wrap: anywhere;
        white-space: pre-wrap;
      }
      .tutor-prep-recent-line[data-legacy="true"] {
        color: var(--dsw-alias-label-secondary);
      }
      .tutor-commute-verdict {
        margin: 0 0 12px;
        padding: 12px 14px;
        border: 0.5px solid var(--dsw-alias-border-l1);
        border-left-width: 3px;
        border-radius: 10px;
        background: var(--dsw-alias-bg-base);
      }
      .tutor-commute-verdict[data-tone="positive"] {
        border-left-color: var(--dsw-alias-state-success-primary);
      }
      .tutor-commute-verdict[data-tone="negative"] {
        border-left-color: var(--dsw-alias-state-error-primary);
      }
      .tutor-commute-verdict[data-tone="neutral"] {
        border-left-color: var(--dsw-alias-border-l2);
      }
      .tutor-commute-verdict-text {
        margin: 0;
        color: var(--dsw-alias-label-primary);
        font-size: 13px;
        font-weight: 500;
        line-height: 20px;
      }
      .tutor-commute-verdict-note {
        margin: 4px 0 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
      }
      .tutor-commute-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }
      .tutor-commute-card {
        box-sizing: border-box;
        padding: 14px;
        border: 0.5px solid var(--dsw-alias-border-l1);
        border-radius: 10px;
        background: var(--dsw-alias-bg-base);
      }
      .tutor-commute-card[data-fastest="true"] {
        border-color: var(--dsw-alias-brand-primary);
      }
      .tutor-commute-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .tutor-commute-mode {
        font-size: 14px;
        font-weight: 500;
        line-height: 22px;
      }
      .tutor-badge {
        flex: none;
        padding: 2px 7px;
        border-radius: 999px;
        background: var(--dsw-alias-interactive-bg-hover);
        color: var(--dsw-alias-label-primary);
        font-size: 11px;
        line-height: 16px;
      }
      .tutor-commute-duration {
        margin: 10px 0 2px;
        font-size: 20px;
        font-weight: 500;
        line-height: 28px;
      }
      .tutor-commute-distance,
      .tutor-commute-provider,
      .tutor-commute-notice,
      .tutor-commute-error {
        margin: 2px 0 0;
        font-size: 12px;
        line-height: 18px;
        overflow-wrap: anywhere;
      }
      .tutor-commute-distance,
      .tutor-commute-provider,
      .tutor-commute-notice {
        color: var(--dsw-alias-label-secondary);
      }
      .tutor-commute-error {
        color: var(--dsw-alias-state-error-primary);
        white-space: pre-wrap;
      }
      .tutor-commute-bar {
        height: 4px;
        margin-top: 10px;
        border-radius: 999px;
        background: var(--dsw-alias-border-l1);
        overflow: hidden;
      }
      .tutor-commute-bar span {
        display: block;
        height: 100%;
        border-radius: inherit;
        background: var(--dsw-alias-brand-primary);
      }
      .tutor-commute-summary {
        margin: 0 0 12px;
        color: var(--dsw-alias-label-primary);
        font-size: 13px;
        line-height: 20px;
      }
      .tutor-commute-summary-meta {
        margin: 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
        overflow-wrap: anywhere;
      }
      @media (max-width: 767px) {
        .tutor-page {
          padding-inline: 20px;
        }
        .tutor-card {
          padding: 16px;
        }
        .tutor-form-grid,
        .tutor-commute-grid {
          grid-template-columns: 1fr;
        }
      }
      @media (pointer: coarse) {
        .tutor-input,
        .tutor-textarea {
          font-size: 16px;
        }
      }
    `

    function StudentNameField({
      t,
      idPrefix,
      existingNames,
      value,
      onChange,
      disabled,
      showHint = false,
    }) {
      const names = Array.from(new Set(
        (Array.isArray(existingNames) ? existingNames : [])
          .filter(name => typeof name === 'string' && name !== ''),
      )).sort((left, right) => left.localeCompare(right, 'zh'))
      const [addingNew, setAddingNew] = React.useState(
        () => typeof value === 'string' && value !== '' && !names.includes(value),
      )
      const selectValue = addingNew ? NEW_STUDENT_OPTION : (names.includes(value) ? value : '')

      function handleSelect(next) {
        if (next === NEW_STUDENT_OPTION) {
          setAddingNew(true)
          onChange('')
          return
        }
        setAddingNew(false)
        onChange(next)
      }

      return h(React.Fragment, null,
        h('div', { className: 'tutor-field' },
          h('label', { className: 'tutor-label', htmlFor: `${idPrefix}-existing-student` }, t('studentLabel')),
          h('select', {
            id: `${idPrefix}-existing-student`,
            className: 'tutor-input',
            value: selectValue,
            disabled,
            onChange: (event) => handleSelect(event.target.value),
          },
          h('option', { value: '' }, t('selectStudentPlaceholder')),
          names.map(name => h('option', { key: name, value: name }, name)),
          h('option', { value: NEW_STUDENT_OPTION }, t('newStudentOption')))),
        addingNew
          ? h('div', { className: 'tutor-field' },
            h('label', { className: 'tutor-label', htmlFor: `${idPrefix}-new-student` }, t('newStudentLabel')),
            h('input', {
              id: `${idPrefix}-new-student`,
              className: 'tutor-input',
              type: 'text',
              value,
              disabled,
              onChange: (event) => onChange(event.target.value),
              placeholder: t('studentPlaceholder'),
              maxLength: MAX_STUDENT_LENGTH,
              autoComplete: 'off',
              spellCheck: false,
            }))
          : null,
        showHint ? h('p', { className: 'tutor-hint' }, t('studentHint')) : null)
    }

    function RecordEditor({ record, t, busy, existingStudents, onSave, onCancel, onGeneratePlan }) {
      const [student, setStudent] = React.useState(record.student || '')
      const [lessonAt, setLessonAt] = React.useState(() => storedTimestampToInputValue(record.timestamp))
      const [lessonContent, setLessonContent] = React.useState(record.lessonContent || '')
      const [weakPoint, setWeakPoint] = React.useState(record.weakPoint || '')
      const [nextPlan, setNextPlan] = React.useState(record.nextPlan || '')
      const [planBusy, setPlanBusy] = React.useState(false)
      const [error, setError] = React.useState('')
      const [submitting, setSubmitting] = React.useState(false)

      async function handleSubmit(event) {
        event.preventDefault()
        if (submitting || busy || planBusy) return

        const name = student.trim()
        const lesson = lessonAt.trim()
        const content = lessonContent.trim()
        const weak = weakPoint.trim()
        if (name === '') {
          setError(t('requiredStudent'))
          return
        }
        if (lesson === '') {
          setError(t('requiredLessonTime'))
          return
        }
        if (content === '') {
          setError(t('requiredContent'))
          return
        }
        if (weak === '') {
          setError(t('requiredWeakPoint'))
          return
        }

        setSubmitting(true)
        setError('')
        try {
          await onSave({
            student: record.student,
            line: record.line,
            expectedRaw: record.raw,
            nextStudent: name,
            lessonAt: lesson,
            lessonContent: content,
            weakPoint: weak,
            lessonStatus: record.lessonStatus || '',
            lessonSummary: record.lessonSummary || '',
            nextPlan: nextPlan.trim(),
          })
        } catch (saveError) {
          setError(errorText(saveError, t('editFailed')))
        } finally {
          setSubmitting(false)
        }
      }

      async function handleGeneratePlan() {
        if (planBusy || busy || submitting) return
        const content = lessonContent.trim()
        const weak = weakPoint.trim()
        if (content === '') {
          setError(t('requiredContent'))
          return
        }
        if (weak === '') {
          setError(t('requiredWeakPoint'))
          return
        }

        setPlanBusy(true)
        setError('')
        try {
          const data = await onGeneratePlan({
            lessonContent: content,
            weakPoint: weak,
            lessonStatus: record.lessonStatus || '',
            lessonSummary: record.lessonSummary || '',
          })
          if (typeof data.plan === 'string') setNextPlan(data.plan)
        } catch (planError) {
          setError(errorText(planError, t('planFailed')))
        } finally {
          setPlanBusy(false)
        }
      }

      return h('form', {
        className: 'tutor-record-editor',
        onSubmit: handleSubmit,
        noValidate: true,
      },
      h('h3', { className: 'tutor-form-title' }, t('editRecord')),
      h(StudentNameField, {
        t,
        idPrefix: 'tutor-records-edit',
        existingNames: existingStudents,
        value: student,
        onChange: setStudent,
        disabled: busy || submitting || planBusy,
      }),
      h('div', { className: 'tutor-field' },
        h('label', { className: 'tutor-label', htmlFor: 'tutor-records-edit-lesson-at' }, t('lessonTimeLabel')),
        h('input', {
          id: 'tutor-records-edit-lesson-at',
          className: 'tutor-input',
          type: 'datetime-local',
          value: lessonAt,
          onChange: (event) => setLessonAt(event.target.value),
          step: 60,
          required: true,
          'aria-required': 'true',
        })),
      h('div', { className: 'tutor-field' },
        h('label', { className: 'tutor-label', htmlFor: 'tutor-records-edit-content' }, t('contentLabel')),
        h('textarea', {
          id: 'tutor-records-edit-content',
          className: 'tutor-textarea',
          value: lessonContent,
          onChange: (event) => setLessonContent(event.target.value),
          placeholder: t('contentPlaceholder'),
          maxLength: MAX_LESSON_SECTION_LENGTH,
          rows: 3,
          required: true,
          'aria-required': 'true',
        })),
      h('div', { className: 'tutor-field' },
        h('label', { className: 'tutor-label', htmlFor: 'tutor-records-edit-weak-point' }, t('weakPointFieldLabel')),
        h('textarea', {
          id: 'tutor-records-edit-weak-point',
          className: 'tutor-textarea',
          value: weakPoint,
          onChange: (event) => setWeakPoint(event.target.value),
          placeholder: t('weakPointPlaceholder'),
          maxLength: MAX_LESSON_SECTION_LENGTH,
          rows: 3,
          required: true,
          'aria-required': 'true',
        })),
      (record.lessonStatus || record.lessonSummary)
        ? h('div', { className: 'tutor-callout' },
          h('strong', null, t('legacyFeedbackLabel')),
          record.lessonStatus
            ? h('p', null, `${t('statusLabel')}：${record.lessonStatus}`)
            : null,
          record.lessonSummary
            ? h('p', null, `${t('summaryLabel')}：${record.lessonSummary}`)
            : null)
        : null,
      h('div', { className: 'tutor-field' },
        h('div', { className: 'tutor-label-row' },
          h('div', { className: 'tutor-label-actions' },
            h('label', { className: 'tutor-label', htmlFor: 'tutor-records-edit-next-plan' }, t('nextPlanOptional')),
            h('button', {
              className: 'tutor-inline-button',
              type: 'button',
              disabled: busy || submitting || planBusy,
              onClick: handleGeneratePlan,
            }, planBusy ? t('generatingPlan') : t('nextPlan'))),
          h('span', { className: 'tutor-counter' }, `${nextPlan.length}/${MAX_NEXT_PLAN_LENGTH}`)),
        h('textarea', {
          id: 'tutor-records-edit-next-plan',
          className: 'tutor-textarea',
          value: nextPlan,
          onChange: (event) => setNextPlan(event.target.value),
          placeholder: t('nextPlanPlaceholder'),
          maxLength: MAX_NEXT_PLAN_LENGTH,
          rows: 3,
        }),
        h('p', { className: 'tutor-hint' }, t('nextPlanHint'))),
      error !== ''
        ? h('p', {
          className: 'tutor-notice',
          role: 'alert',
          'data-tone': 'error',
        }, error)
        : null,
      h('div', { className: 'tutor-actions' },
        h('button', {
          className: 'tutor-save',
          type: 'submit',
          disabled: busy || submitting || planBusy,
        }, submitting ? t('saving') : t('saveEdit')),
        h('button', {
          className: 'tutor-secondary',
          type: 'button',
          disabled: busy || submitting || planBusy,
          onClick: onCancel,
        }, t('cancel'))))
    }

    function gradeLabel(t, grade) {
      const option = GRADE_OPTIONS.find(([value]) => value === String(grade))
      return option === undefined ? String(grade) : t(option[1])
    }

    function formatPrepTimestamp(value) {
      if (typeof value !== 'string' || value === '') return ''
      const date = new Date(value)
      if (Number.isNaN(date.getTime())) return value
      const pad = (part) => String(part).padStart(2, '0')
      return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
    }

    function subjectsForGrade(grade) {
      return GRADE_SUBJECTS[String(grade)] ?? GRADE_SUBJECTS[1]
    }

    function versionsForSubjectSelection(subjectChoice) {
      if (subjectChoice === CUSTOM_TEXTBOOK) return GENERIC_VERSIONS
      return SUBJECT_VERSIONS[subjectChoice] ?? GENERIC_VERSIONS
    }

    function initialTextbookSelection(initial) {
      const rawGrade = initial !== null && typeof initial === 'object' && initial.grade !== undefined
        ? String(initial.grade)
        : '1'
      const grade = ['1', '2', '3', '4', '5', '6', '7', '8', '9'].includes(rawGrade) ? rawGrade : '1'
      const subjects = subjectsForGrade(grade)
      const rawSubject = initial !== null && typeof initial === 'object' && typeof initial.subject === 'string'
        ? initial.subject.trim()
        : ''
      const subjectChoice = subjects.includes(rawSubject)
        ? rawSubject
        : rawSubject !== '' ? CUSTOM_TEXTBOOK : subjects[0]
      const customSubject = subjectChoice === CUSTOM_TEXTBOOK ? rawSubject : ''
      const versions = versionsForSubjectSelection(subjectChoice)
      const rawVersion = initial !== null && typeof initial === 'object' && typeof initial.version === 'string'
        ? initial.version.trim()
        : ''
      const versionChoice = versions.includes(rawVersion)
        ? rawVersion
        : rawVersion !== '' ? CUSTOM_TEXTBOOK : versions[0]
      const customVersion = versionChoice === CUSTOM_TEXTBOOK ? rawVersion : ''
      return { grade, subjectChoice, customSubject, versionChoice, customVersion }
    }

    function useTextbookSelection(initial) {
      const [state, setState] = React.useState(() => initialTextbookSelection(initial))
      const subjects = subjectsForGrade(state.grade)
      const versions = versionsForSubjectSelection(state.subjectChoice)
      const subject = state.subjectChoice === CUSTOM_TEXTBOOK
        ? state.customSubject.trim()
        : state.subjectChoice
      const version = state.versionChoice === CUSTOM_TEXTBOOK
        ? state.customVersion.trim()
        : state.versionChoice

      function changeGrade(value) {
        setState((current) => {
          const nextSubjects = subjectsForGrade(value)
          let subjectChoice = current.subjectChoice
          let customSubject = current.customSubject
          if (subjectChoice !== CUSTOM_TEXTBOOK && !nextSubjects.includes(subjectChoice)) {
            subjectChoice = nextSubjects[0] ?? ''
            customSubject = ''
          }
          const nextVersions = versionsForSubjectSelection(subjectChoice)
          let versionChoice = current.versionChoice
          let customVersion = current.customVersion
          if (subjectChoice !== current.subjectChoice) {
            versionChoice = nextVersions[0] ?? ''
            customVersion = ''
          } else if (versionChoice !== CUSTOM_TEXTBOOK && !nextVersions.includes(versionChoice)) {
            versionChoice = nextVersions[0] ?? ''
            customVersion = ''
          }
          return { grade: value, subjectChoice, customSubject, versionChoice, customVersion }
        })
      }

      function changeSubject(value) {
        setState((current) => {
          const nextVersions = versionsForSubjectSelection(value)
          let versionChoice = current.versionChoice
          let customVersion = current.customVersion
          if (value !== CUSTOM_TEXTBOOK) customVersion = ''
          if (versionChoice !== CUSTOM_TEXTBOOK && !nextVersions.includes(versionChoice)) {
            versionChoice = nextVersions[0] ?? ''
            customVersion = ''
          }
          return {
            ...current,
            subjectChoice: value,
            customSubject: value === CUSTOM_TEXTBOOK ? current.customSubject : '',
            versionChoice,
            customVersion,
          }
        })
      }

      function changeCustomSubject(value) {
        setState((current) => ({ ...current, customSubject: value }))
      }

      function changeVersionChoice(value) {
        setState((current) => ({
          ...current,
          versionChoice: value,
          customVersion: value === CUSTOM_TEXTBOOK ? current.customVersion : '',
        }))
      }

      function changeCustomVersion(value) {
        setState((current) => ({ ...current, customVersion: value }))
      }

      return {
        ...state,
        subjects,
        versions,
        subject,
        version,
        changeGrade,
        changeSubject,
        changeCustomSubject,
        changeVersionChoice,
        changeCustomVersion,
      }
    }

    function TextbookFields({ t, textbook, idPrefix, disabled, onResetPreview }) {
      const notify = () => {
        if (typeof onResetPreview === 'function') onResetPreview()
      }
      return h(React.Fragment, null,
        h('div', { className: 'tutor-field' },
          h('label', { className: 'tutor-label', htmlFor: `${idPrefix}-grade` }, t('prepGradeLabel')),
          h('select', {
            id: `${idPrefix}-grade`,
            className: 'tutor-input',
            value: textbook.grade,
            disabled,
            onChange: (event) => {
              notify()
              textbook.changeGrade(event.target.value)
            },
            'aria-required': 'true',
          }, GRADE_OPTIONS.map(([value, key]) => h('option', { key: value, value }, t(key))))),
        h('div', { className: 'tutor-field' },
          h('label', { className: 'tutor-label', htmlFor: `${idPrefix}-subject` }, t('prepSubjectLabel')),
          h('select', {
            id: `${idPrefix}-subject`,
            className: 'tutor-input',
            value: textbook.subjectChoice,
            disabled,
            onChange: (event) => {
              notify()
              textbook.changeSubject(event.target.value)
            },
            'aria-required': 'true',
          },
          textbook.subjects.map(subject => h('option', { key: subject, value: subject }, subject)),
          h('option', { value: CUSTOM_TEXTBOOK }, t('customOption')))),
        textbook.subjectChoice === CUSTOM_TEXTBOOK
          ? h('div', { className: 'tutor-field' },
            h('label', { className: 'tutor-label', htmlFor: `${idPrefix}-custom-subject` }, t('prepCustomSubjectLabel')),
            h('input', {
              id: `${idPrefix}-custom-subject`,
              className: 'tutor-input',
              type: 'text',
              value: textbook.customSubject,
              disabled,
              onChange: (event) => {
                notify()
                textbook.changeCustomSubject(event.target.value)
              },
              placeholder: t('prepCustomSubjectPlaceholder'),
              maxLength: MAX_PREP_SUBJECT_LENGTH,
              autoComplete: 'off',
              spellCheck: false,
            }))
          : null,
        h('div', { className: 'tutor-field' },
          h('label', { className: 'tutor-label', htmlFor: `${idPrefix}-version` }, t('prepVersionLabel')),
          h('select', {
            id: `${idPrefix}-version`,
            className: 'tutor-input',
            value: textbook.versionChoice,
            disabled,
            onChange: (event) => {
              notify()
              textbook.changeVersionChoice(event.target.value)
            },
            'aria-required': 'true',
          },
          textbook.versions.map(version => h('option', { key: version, value: version }, version)),
          h('option', { value: CUSTOM_TEXTBOOK }, t('customOption')))),
        textbook.versionChoice === CUSTOM_TEXTBOOK
          ? h('div', { className: 'tutor-field' },
            h('label', { className: 'tutor-label', htmlFor: `${idPrefix}-custom-version` }, t('prepCustomVersionLabel')),
            h('input', {
              id: `${idPrefix}-custom-version`,
              className: 'tutor-input',
              type: 'text',
              value: textbook.customVersion,
              disabled,
              onChange: (event) => {
                notify()
                textbook.changeCustomVersion(event.target.value)
              },
              placeholder: t('prepCustomVersionPlaceholder'),
              maxLength: MAX_PREP_VERSION_LENGTH,
              autoComplete: 'off',
              spellCheck: false,
            }))
          : null)
    }

    function PrepSections({ t, plan }) {
      const sections = []
      if (typeof plan.weakPoints === 'string' && plan.weakPoints.trim() !== '') {
        sections.push(['prepLegacyWeakPointsLabel', plan.weakPoints])
      }
      sections.push(['reviewLabel', plan.review])
      sections.push(['newChapterLabel', plan.newChapter])
      const practice = prepPracticeContent(plan)
      if (practice !== '') sections.push(['prepPracticeLabel', practice])
      return h(React.Fragment, null, sections.map(([labelKey, value]) => {
        if (typeof value !== 'string' || value.trim() === '') return null
        return h('div', { className: 'tutor-record-section', key: labelKey },
          h('span', { className: 'tutor-record-label' }, t(labelKey)),
          h('p', { className: 'tutor-record-content' }, value))
      }))
    }

    function PrepEditor({ t, plan, studentName, students, busy, onSave, onCancel }) {
      const [nextStudent, setNextStudent] = React.useState(studentName)
      const textbook = useTextbookSelection(plan)
      const [chapter, setChapter] = React.useState(plan.chapter || '')
      const [weakPoints, setWeakPoints] = React.useState(plan.weakPoints || '')
      const [review, setReview] = React.useState(plan.review || '')
      const [newChapter, setNewChapter] = React.useState(plan.newChapter || '')
      const [practice, setPractice] = React.useState(() => [
        typeof plan.classPractice === 'string' ? plan.classPractice.trim() : '',
        typeof plan.homework === 'string' ? plan.homework.trim() : '',
      ].filter(part => part !== '').join('\n\n'))
      const [error, setError] = React.useState('')
      const [submitting, setSubmitting] = React.useState(false)

      async function handleSubmit(event) {
        event.preventDefault()
        if (submitting || busy) return
        const name = nextStudent.trim()
        const subject = textbook.subject.trim()
        const version = textbook.version.trim()
        const chapterValue = chapter.trim()
        if (name === '') {
          setError(t('requiredStudent'))
          return
        }
        if (subject === '') {
          setError(t('prepRequiredSubject'))
          return
        }
        if (version === '') {
          setError(t('prepRequiredVersion'))
          return
        }
        if (chapterValue === '') {
          setError(t('prepRequiredChapter'))
          return
        }

        setSubmitting(true)
        setError('')
        try {
          await onSave({
            student: studentName,
            id: plan.id,
            nextStudent: name,
            grade: textbook.grade,
            subject,
            version,
            chapter: chapterValue,
            weakPoints: weakPoints.trim(),
            review: review.trim(),
            newChapter: newChapter.trim(),
            classPractice: practice.trim(),
            homework: '',
            sourceCount: Number.isInteger(plan.sourceCount) ? plan.sourceCount : 0,
          })
        } catch (saveError) {
          setError(errorText(saveError, t('prepEditFailed')))
        } finally {
          setSubmitting(false)
        }
      }

      function contentField(idSuffix, labelKey, value, setValue) {
        return h('div', { className: 'tutor-field' },
          h('label', { className: 'tutor-label', htmlFor: `tutor-prep-edit-${idSuffix}` }, t(labelKey)),
          h('textarea', {
            id: `tutor-prep-edit-${idSuffix}`,
            className: 'tutor-textarea',
            value,
            onChange: (event) => setValue(event.target.value),
            rows: 4,
          }))
      }

      return h('form', {
        className: 'tutor-record-editor',
        onSubmit: handleSubmit,
        noValidate: true,
      },
      h('h3', { className: 'tutor-form-title' }, t('editPrep')),
      h('div', { className: 'tutor-form-grid' },
        h(StudentNameField, {
          t,
          idPrefix: 'tutor-prep-edit',
          existingNames: students,
          value: nextStudent,
          onChange: setNextStudent,
          disabled: busy || submitting,
        }),
        h(TextbookFields, {
          t,
          textbook,
          idPrefix: 'tutor-prep-edit',
          disabled: busy || submitting,
        }),
        h('div', { className: 'tutor-field tutor-field-wide' },
          h('label', { className: 'tutor-label', htmlFor: 'tutor-prep-edit-chapter' }, t('prepChapterLabel')),
          h('input', {
            id: 'tutor-prep-edit-chapter',
            className: 'tutor-input',
            type: 'text',
            value: chapter,
            onChange: (event) => setChapter(event.target.value),
            placeholder: t('prepChapterPlaceholder'),
            maxLength: MAX_PREP_CHAPTER_LENGTH,
            required: true,
            'aria-required': 'true',
            autoComplete: 'off',
            spellCheck: false,
          }))),
      plan.weakPoints
        ? contentField('weak-points', 'prepLegacyWeakPointsLabel', weakPoints, setWeakPoints)
        : null,
      contentField('review', 'reviewLabel', review, setReview),
      contentField('new-chapter', 'newChapterLabel', newChapter, setNewChapter),
      contentField('practice', 'prepPracticeLabel', practice, setPractice),
      error !== ''
        ? h('p', {
          className: 'tutor-notice',
          role: 'alert',
          'data-tone': 'error',
        }, error)
        : null,
      h('div', { className: 'tutor-actions' },
        h('button', {
          className: 'tutor-save',
          type: 'submit',
          disabled: busy || submitting,
        }, submitting ? t('saving') : t('savePrepEdit')),
        h('button', {
          className: 'tutor-secondary',
          type: 'button',
          disabled: busy || submitting,
          onClick: onCancel,
        }, t('cancel'))))
    }

    function PrepPanel({
      t,
      students,
      recordsLoading,
      listPreps,
      generatePrep,
      savePrep,
      updatePrep,
      deletePrep,
    }) {
      const [prepData, setPrepData] = React.useState({ students: [], directoryPath: '' })
      const [prepLoading, setPrepLoading] = React.useState(true)
      const [prepLoadError, setPrepLoadError] = React.useState('')
      const [prepReloadToken, setPrepReloadToken] = React.useState(0)
      const [prepStudent, setPrepStudent] = React.useState('')
      const [chapter, setChapter] = React.useState('')
      const textbook = useTextbookSelection(null)
      const [prepGenerating, setPrepGenerating] = React.useState(false)
      const [prepPreview, setPrepPreview] = React.useState(null)
      const [prepPreviewSavedId, setPrepPreviewSavedId] = React.useState('')
      const [prepNotice, setPrepNotice] = React.useState(null)
      const [prepMutating, setPrepMutating] = React.useState(false)
      const [prepListNotice, setPrepListNotice] = React.useState(null)
      const [editingPrep, setEditingPrep] = React.useState(null)
      const [deletingPrep, setDeletingPrep] = React.useState(null)
      const alive = React.useRef(true)
      const prepLoadSequence = React.useRef(0)

      React.useEffect(() => {
        alive.current = true
        return () => {
          alive.current = false
        }
      }, [])

      React.useEffect(() => {
        const controller = new AbortController()
        const sequence = ++prepLoadSequence.current
        setPrepLoading(true)
        setPrepLoadError('')
        listPreps(controller.signal).then((data) => {
          if (!alive.current || controller.signal.aborted || sequence !== prepLoadSequence.current) return
          setPrepData({
            students: Array.isArray(data.students) ? data.students : [],
            directoryPath: typeof data.directoryPath === 'string' ? data.directoryPath : '',
          })
          setEditingPrep(null)
          setDeletingPrep(null)
          setPrepLoading(false)
        }, (error) => {
          if (!alive.current || controller.signal.aborted || sequence !== prepLoadSequence.current) return
          setPrepLoading(false)
          setPrepLoadError(errorText(error, t('prepLoadFailed')))
        })
        return () => {
          controller.abort()
        }
      }, [prepReloadToken])

      const recordNames = students
        .map(item => item !== null && typeof item === 'object' ? item.name : '')
        .filter(name => typeof name === 'string' && name !== '')
      const prepNames = prepData.students
        .map(item => item !== null && typeof item === 'object' ? item.name : '')
        .filter(name => typeof name === 'string' && name !== '')
      const allStudentNames = Array.from(new Set([...recordNames, ...prepNames]))
        .sort((left, right) => left.localeCompare(right, 'zh'))
      const selectedStudentName = allStudentNames.includes(prepStudent)
        ? prepStudent
        : (allStudentNames[0] ?? '')
      const recordHasStudent = recordNames.includes(selectedStudentName)
      const selectedRecordStudent = students.find(
        item => item !== null && typeof item === 'object' && item.name === selectedStudentName,
      ) ?? null
      const recentRecords = recentPrepRecordsForDisplay(
        selectedRecordStudent !== null ? selectedRecordStudent.records : [],
      )
      const selectedPrepStudent = prepData.students.find(
        item => item !== null && typeof item === 'object' && item.name === selectedStudentName,
      ) ?? null
      const selectedPlans = selectedPrepStudent !== null && Array.isArray(selectedPrepStudent.plans)
        ? selectedPrepStudent.plans
        : []
      const visiblePreview = prepPreview !== null && prepPreview.student === selectedStudentName
        ? prepPreview
        : null
      const interactionLocked = prepGenerating || prepMutating || editingPrep !== null || deletingPrep !== null

      function clearPreview() {
        setPrepPreview(null)
        setPrepPreviewSavedId('')
        setPrepNotice(null)
      }

      function selectStudent(value) {
        if (interactionLocked) return
        setPrepStudent(value)
        setPrepPreview(null)
        setPrepPreviewSavedId('')
        setPrepNotice(null)
        setPrepListNotice(null)
        setEditingPrep(null)
        setDeletingPrep(null)
      }

      async function handleGenerate(event) {
        event.preventDefault()
        if (interactionLocked) return
        if (recordsLoading) {
          setPrepNotice({ tone: 'error', text: t('prepRecordsLoading') })
          return
        }
        if (selectedStudentName === '') {
          setPrepNotice({ tone: 'error', text: t('prepRequiredStudent') })
          return
        }
        if (!recordHasStudent) {
          setPrepNotice({ tone: 'error', text: t('prepNoRecordHint') })
          return
        }
        const subject = textbook.subject.trim()
        const version = textbook.version.trim()
        const chapterValue = chapter.trim()
        if (subject === '') {
          setPrepNotice({ tone: 'error', text: t('prepRequiredSubject') })
          return
        }
        if (version === '') {
          setPrepNotice({ tone: 'error', text: t('prepRequiredVersion') })
          return
        }
        if (chapterValue === '') {
          setPrepNotice({ tone: 'error', text: t('prepRequiredChapter') })
          return
        }

        setPrepGenerating(true)
        setPrepNotice(null)
        setPrepPreview(null)
        setPrepPreviewSavedId('')
        try {
          const data = await generatePrep({
            student: selectedStudentName,
            grade: textbook.grade,
            subject,
            version,
            chapter: chapterValue,
          })
          if (!alive.current) return
          setPrepPreview({
            ...data,
            student: selectedStudentName,
            grade: textbook.grade,
            subject,
            version,
            chapter: chapterValue,
          })
        } catch (error) {
          if (alive.current) {
            setPrepNotice({ tone: 'error', text: errorText(error, t('prepGenerateFailed')) })
          }
        } finally {
          if (alive.current) setPrepGenerating(false)
        }
      }

      async function handleSavePreview() {
        if (visiblePreview === null || prepMutating || prepGenerating || prepPreviewSavedId !== '') return
        const preview = visiblePreview
        setPrepMutating(true)
        setPrepNotice(null)
        prepLoadSequence.current += 1
        setPrepLoading(false)
        setPrepLoadError('')
        try {
          const data = await savePrep({
            student: preview.student,
            grade: preview.grade,
            subject: preview.subject,
            version: preview.version,
            chapter: preview.chapter,
            weakPoints: preview.weakPoints || '',
            review: preview.review || '',
            newChapter: preview.newChapter || '',
            classPractice: preview.classPractice || '',
            homework: preview.homework || '',
            sourceCount: Number.isInteger(preview.sourceCount) ? preview.sourceCount : 0,
          })
          if (!alive.current) return
          setPrepData({
            students: Array.isArray(data.students) ? data.students : [],
            directoryPath: typeof data.directoryPath === 'string' ? data.directoryPath : '',
          })
          setPrepPreviewSavedId(typeof data.savedPlanId === 'string' ? data.savedPlanId : 'saved')
          setPrepListNotice({ tone: 'success', text: t('prepSaved') })
        } catch (error) {
          if (alive.current) {
            setPrepNotice({ tone: 'error', text: errorText(error, t('prepSaveFailed')) })
          }
        } finally {
          if (alive.current) setPrepMutating(false)
        }
      }

      async function handleCopyPreview() {
        if (visiblePreview === null) return
        const text = buildPrepCopyText(t, visiblePreview)
        if (text === '') {
          setPrepNotice({ tone: 'error', text: t('prepCopyFailed') })
          return
        }
        try {
          await copyTextToClipboard(text)
          if (alive.current) setPrepNotice({ tone: 'success', text: t('prepCopied') })
        } catch {
          if (alive.current) setPrepNotice({ tone: 'error', text: t('prepCopyFailed') })
        }
      }

      async function handleCopySavedPlan(plan) {
        const text = buildPrepCopyText(t, plan)
        if (text === '') {
          setPrepListNotice({ tone: 'error', text: t('prepCopyFailed') })
          return
        }
        try {
          await copyTextToClipboard(text)
          if (alive.current) setPrepListNotice({ tone: 'success', text: t('prepCopied') })
        } catch {
          if (alive.current) setPrepListNotice({ tone: 'error', text: t('prepCopyFailed') })
        }
      }

      function beginEditPlan(plan) {
        if (interactionLocked) return
        setEditingPrep({ student: selectedStudentName, plan })
        setDeletingPrep(null)
        setPrepListNotice(null)
      }

      function beginDeletePlan(plan) {
        if (interactionLocked) return
        setDeletingPrep({ student: selectedStudentName, plan })
        setEditingPrep(null)
        setPrepListNotice(null)
      }

      function cancelPlanChange() {
        if (prepMutating) return
        setEditingPrep(null)
        setDeletingPrep(null)
      }

      async function saveEdit(input) {
        if (prepMutating) throw new Error(t('prepEditFailed'))
        setPrepMutating(true)
        setPrepListNotice(null)
        prepLoadSequence.current += 1
        setPrepLoading(false)
        setPrepLoadError('')
        try {
          const data = await updatePrep(input)
          if (!alive.current) return
          setPrepData({
            students: Array.isArray(data.students) ? data.students : [],
            directoryPath: typeof data.directoryPath === 'string' ? data.directoryPath : '',
          })
          if (typeof data.savedStudent === 'string' && data.savedStudent !== '') {
            setPrepStudent(data.savedStudent)
          }
          setEditingPrep(null)
          setDeletingPrep(null)
          setPrepListNotice({ tone: 'success', text: t('prepEditSaved') })
        } finally {
          if (alive.current) setPrepMutating(false)
        }
      }

      async function confirmDelete() {
        if (deletingPrep === null || prepMutating) return
        const target = deletingPrep
        setPrepMutating(true)
        setPrepListNotice(null)
        prepLoadSequence.current += 1
        setPrepLoading(false)
        setPrepLoadError('')
        try {
          const data = await deletePrep({
            student: target.student,
            id: target.plan.id,
          })
          if (!alive.current) return
          setPrepData({
            students: Array.isArray(data.students) ? data.students : [],
            directoryPath: typeof data.directoryPath === 'string' ? data.directoryPath : '',
          })
          setEditingPrep(null)
          setDeletingPrep(null)
          setPrepListNotice({ tone: 'success', text: t('prepDeleted') })
        } catch (error) {
          if (alive.current) {
            setPrepListNotice({ tone: 'error', text: errorText(error, t('prepDeleteFailed')) })
          }
        } finally {
          if (alive.current) setPrepMutating(false)
        }
      }

      function renderPrepFailure() {
        return h('div', { className: 'tutor-failure', role: 'alert' },
          h('p', null, prepLoadError),
          h('button', {
            type: 'button',
            className: 'tutor-secondary',
            disabled: prepMutating,
            onClick: () => setPrepReloadToken(value => value + 1),
          }, t('retry')))
      }

      function renderPrepList() {
        if (prepLoading && prepData.students.length === 0) {
          return h('p', { className: 'tutor-state', role: 'status' }, t('prepLoading'))
        }
        if (prepLoadError !== '' && prepData.students.length === 0) {
          return renderPrepFailure()
        }
        const parts = []
        if (prepLoadError !== '') parts.push(renderPrepFailure())
        if (selectedPlans.length === 0) {
          parts.push(h('p', { className: 'tutor-empty' },
            allStudentNames.length === 0 ? t('prepEmptyAll') : t('prepEmpty')))
          return h(React.Fragment, null, ...parts)
        }
        parts.push(h('ul', { className: 'tutor-records', 'aria-label': t('prepSavedTitle') },
          selectedPlans.map((plan, index) => {
            const planId = plan !== null && typeof plan === 'object' && typeof plan.id === 'string'
              ? plan.id
              : `plan-${index}`
            const isEditing = editingPrep !== null && editingPrep.plan.id === planId
            const isDeleting = deletingPrep !== null && deletingPrep.plan.id === planId
            if (isEditing) {
              return h('li', { key: planId, className: 'tutor-record' },
                h(PrepEditor, {
                  key: planId,
                  t,
                  plan,
                  studentName: editingPrep.student,
                  students: allStudentNames,
                  busy: prepMutating,
                  onSave: saveEdit,
                  onCancel: cancelPlanChange,
                }))
            }
            const updatedAt = formatPrepTimestamp(plan.updatedAt || plan.createdAt)
            return h('li', { key: planId, className: 'tutor-record' },
              h('div', { className: 'tutor-record-head' },
                h('span', { className: 'tutor-record-name' }, plan.chapter || t('prepSavedTitle')),
                updatedAt !== '' ? h('span', { className: 'tutor-record-date' }, updatedAt) : null),
              h('div', { className: 'tutor-prep-meta' },
                h('span', null, t('prepPlanMeta', {
                  grade: gradeLabel(t, plan.grade),
                  subject: plan.subject || '',
                  version: plan.version || '',
                })),
                Number.isInteger(plan.sourceCount) && plan.sourceCount > 0
                  ? h('span', null, t('prepSourceNote', { count: plan.sourceCount }))
                  : null),
              h(PrepSections, { t, plan }),
              isDeleting
                ? h('div', { className: 'tutor-delete-confirm', 'aria-live': 'polite' },
                  h('p', null, t('deletePrepConfirm')),
                  h('div', { className: 'tutor-actions' },
                    h('button', {
                      className: 'tutor-secondary',
                      type: 'button',
                      disabled: prepMutating,
                      onClick: cancelPlanChange,
                    }, t('cancel')),
                    h('button', {
                      className: 'tutor-danger',
                      type: 'button',
                      disabled: prepMutating,
                      onClick: confirmDelete,
                    }, prepMutating ? t('prepDeleting') : t('delete'))))
                : h('div', { className: 'tutor-record-actions' },
                  h('button', {
                    className: 'tutor-text-button',
                    type: 'button',
                    disabled: interactionLocked,
                    onClick: () => handleCopySavedPlan(plan),
                  }, t('prepCopy')),
                  h('button', {
                    className: 'tutor-text-button',
                    type: 'button',
                    disabled: interactionLocked,
                    onClick: () => beginEditPlan(plan),
                  }, t('edit')),
                  h('button', {
                    className: 'tutor-text-button',
                    type: 'button',
                    'data-danger': true,
                    disabled: interactionLocked,
                    onClick: () => beginDeletePlan(plan),
                  }, t('delete'))))
          })))
        return h(React.Fragment, null, ...parts)
      }

      return h('div', { className: 'tutor-prep-panel' },
        h('form', {
          className: 'tutor-card',
          onSubmit: handleGenerate,
          noValidate: true,
        },
        h('h2', { className: 'tutor-form-title' }, t('prepTitle')),
        h('p', { className: 'tutor-hint' }, t('prepIntro')),
        h('div', { className: 'tutor-form-grid' },
          h('div', { className: 'tutor-field' },
            h('label', { className: 'tutor-label', htmlFor: 'tutor-prep-student' }, t('studentLabel')),
            h('select', {
              id: 'tutor-prep-student',
              className: 'tutor-input',
              value: selectedStudentName,
              disabled: interactionLocked,
              onChange: (event) => selectStudent(event.target.value),
              'aria-required': 'true',
            },
            allStudentNames.length === 0
              ? h('option', { value: '' }, t('prepNoStudents'))
              : allStudentNames.map(name => h('option', { key: name, value: name }, name)))),
          h(TextbookFields, {
            t,
            textbook,
            idPrefix: 'tutor-prep',
            disabled: interactionLocked,
            onResetPreview: clearPreview,
          }),
          h('div', { className: 'tutor-field tutor-field-wide' },
            h('label', { className: 'tutor-label', htmlFor: 'tutor-prep-chapter' }, t('prepChapterLabel')),
            h('input', {
              id: 'tutor-prep-chapter',
              className: 'tutor-input',
              type: 'text',
              value: chapter,
              disabled: interactionLocked,
              onChange: (event) => {
                clearPreview()
                setChapter(event.target.value)
              },
              placeholder: t('prepChapterPlaceholder'),
              maxLength: MAX_PREP_CHAPTER_LENGTH,
              autoComplete: 'off',
              spellCheck: false,
            }))),
        h('div', { className: 'tutor-prep-recent' },
          h('div', { className: 'tutor-section-head' },
            h('h3', { className: 'tutor-group-title' }, t('prepRecentTitle')),
            h('span', { className: 'tutor-sort-note' }, t('prepRecentHint'))),
          recordsLoading
            ? h('p', { className: 'tutor-hint' }, t('prepRecordsLoading'))
            : recentRecords.length === 0
              ? h('p', { className: 'tutor-hint' }, t('prepRecentEmpty'))
              : h('div', { className: 'tutor-prep-recent-list' },
                recentRecords.map((record, index) => {
                  const weak = recordWeakPointDisplay(record)
                  const timestamp = typeof record.timestamp === 'string' && record.timestamp !== ''
                    ? record.timestamp
                    : [record.date, record.time].filter(Boolean).join(' ')
                  return h('div', {
                    key: `${record.line ?? index}`,
                    className: 'tutor-prep-recent-item',
                  },
                  timestamp !== '' ? h('div', { className: 'tutor-prep-recent-date' }, timestamp) : null,
                  h('p', { className: 'tutor-prep-recent-line' },
                    `${t('contentLabel')}：${record.lessonContent || '—'}`),
                  weak.text !== ''
                    ? h('p', {
                      className: 'tutor-prep-recent-line',
                      'data-legacy': weak.legacy ? 'true' : undefined,
                    }, weak.legacy
                      ? `${t('prepWeakPointFallback')}${weak.text}`
                      : `${t('weakPointFieldLabel')}：${weak.text}`)
                    : null)
                }))),
        selectedStudentName !== '' && !recordsLoading && !recordHasStudent
          ? h('p', { className: 'tutor-notice', role: 'status' }, t('prepNoRecordHint'))
          : null,
        allStudentNames.length === 0
          ? h('p', { className: 'tutor-notice', role: 'status' }, t('prepNoStudents'))
          : null,
        h('p', { className: 'tutor-hint' }, t('prepHint')),
        h('div', { className: 'tutor-actions' },
          h('button', {
            className: 'tutor-save',
            type: 'submit',
            disabled: interactionLocked || recordsLoading || selectedStudentName === '' || !recordHasStudent,
          }, prepGenerating ? t('prepGenerating') : t('generatePrep')))),
        prepNotice !== null
          ? h('p', {
            className: 'tutor-notice tutor-record-notice',
            role: prepNotice.tone === 'error' ? 'alert' : 'status',
            'aria-live': 'polite',
            'data-tone': prepNotice.tone,
          }, prepNotice.text)
          : null,
        visiblePreview !== null
          ? h('div', { className: 'tutor-card' },
            h('div', { className: 'tutor-section-head' },
              h('h2', { className: 'tutor-form-title' }, t('prepPreviewTitle')),
              Number.isInteger(visiblePreview.sourceCount) && visiblePreview.sourceCount > 0
                ? h('span', { className: 'tutor-sort-note' },
                  t('prepSourceNote', { count: visiblePreview.sourceCount }))
                : null),
            h('p', { className: 'tutor-prep-meta' },
              t('prepPreviewMeta', {
                student: visiblePreview.student,
                grade: gradeLabel(t, visiblePreview.grade),
                subject: visiblePreview.subject || '',
                version: visiblePreview.version || '',
                chapter: visiblePreview.chapter || '',
              })),
            h(PrepSections, { t, plan: visiblePreview }),
            h('div', { className: 'tutor-actions' },
              h('button', {
                className: 'tutor-secondary',
                type: 'button',
                disabled: prepGenerating || prepMutating,
                onClick: handleCopyPreview,
              }, t('prepCopy')),
              h('button', {
                className: 'tutor-save',
                type: 'button',
                disabled: interactionLocked || prepPreviewSavedId !== '',
                onClick: handleSavePreview,
              }, prepPreviewSavedId !== ''
                ? t('prepSavedButton')
                : prepMutating ? t('prepSaving') : t('savePrep'))))
          : null,
        h('section', {
          className: 'tutor-records-section',
          'aria-labelledby': 'tutor-prep-saved-heading',
        },
        h('div', { className: 'tutor-section-head' },
          h('h2', {
            id: 'tutor-prep-saved-heading',
            className: 'tutor-section-title',
          }, selectedStudentName !== ''
            ? t('prepSavedFor', { name: selectedStudentName })
            : t('prepSavedTitle')),
          h('span', { className: 'tutor-count' }, t('prepCount', { count: selectedPlans.length }))),
        prepListNotice !== null
          ? h('p', {
            className: 'tutor-notice tutor-record-notice',
            role: prepListNotice.tone === 'error' ? 'alert' : 'status',
            'aria-live': 'polite',
            'data-tone': prepListNotice.tone,
          }, prepListNotice.text)
          : null,
        renderPrepList()),
        h('p', { className: 'tutor-path' },
          h('span', null, t('prepDirectoryLabel')),
          h('code', null, prepData.directoryPath !== '' ? prepData.directoryPath : t('pathUnavailable'))))
    }

    const COMMUTE_MODE_LABELS = {
      walking: 'commuteWalking',
      bicycling: 'commuteBicycling',
      driving: 'commuteDriving',
      transit: 'commuteTransit',
    }

    function formatCommuteDuration(seconds, t) {
      if (!Number.isFinite(seconds) || seconds <= 0) return t('commuteDurationUnknown')
      const minutes = Math.max(1, Math.round(seconds / 60))
      return t('commuteMinutes', { minutes })
    }

    function formatCommuteDistance(meters, t) {
      if (!Number.isFinite(meters) || meters <= 0) return ''
      if (meters >= 1000) return t('commuteKm', { distance: (meters / 1000).toFixed(1) })
      return t('commuteM', { distance: Math.round(meters) })
    }

    function commuteProviderLabel(provider, t) {
      if (provider === 'amap') return t('commuteProviderAmap')
      if (provider === 'osrm') return t('commuteProviderOsrm')
      return provider !== '' ? provider : t('commuteProviderUnknown')
    }

    function CommutePanel({
      t,
      students,
      evaluateCommute,
      saveMapToolsKey,
      listAddressBook,
      saveAddressBook,
    }) {
      const [origin, setOrigin] = React.useState('')
      const [destination, setDestination] = React.useState('')
      const [busy, setBusy] = React.useState(false)
      const [error, setError] = React.useState('')
      const [result, setResult] = React.useState(null)
      const [keyValue, setKeyValue] = React.useState('')
      const [keySaving, setKeySaving] = React.useState(false)
      const [keyError, setKeyError] = React.useState('')
      const [keyNotice, setKeyNotice] = React.useState('')
      const [commuteStudent, setCommuteStudent] = React.useState('')
      const [addressBook, setAddressBook] = React.useState({
        commonAddresses: [DEFAULT_COMMON_ADDRESS],
        studentAddresses: {},
      })
      const [addressBookLoading, setAddressBookLoading] = React.useState(true)
      const [addressBookError, setAddressBookError] = React.useState('')
      const [addressSaving, setAddressSaving] = React.useState(false)
      const [addressNotice, setAddressNotice] = React.useState(null)
      const alive = React.useRef(true)

      React.useEffect(() => {
        alive.current = true
        return () => {
          alive.current = false
        }
      }, [])

      React.useEffect(() => {
        const controller = new AbortController()
        let active = true
        setAddressBookLoading(true)
        setAddressBookError('')
        listAddressBook(controller.signal).then((data) => {
          if (!active || controller.signal.aborted || !alive.current) return
          const book = normalizeAddressBookResponse(data)
          setAddressBook(book)
          setOrigin(previous => previous === ''
            ? (book.commonAddresses[0] || DEFAULT_COMMON_ADDRESS)
            : previous)
          setAddressBookLoading(false)
        }, () => {
          if (!active || controller.signal.aborted || !alive.current) return
          setAddressBook({
            commonAddresses: [DEFAULT_COMMON_ADDRESS],
            studentAddresses: {},
          })
          setOrigin(previous => previous === '' ? DEFAULT_COMMON_ADDRESS : previous)
          setAddressBookError(t('commuteAddressLoadFailed'))
          setAddressBookLoading(false)
        })
        return () => {
          active = false
          controller.abort()
        }
      }, [])

      const recordStudentNames = (Array.isArray(students) ? students : [])
        .map(item => item !== null && typeof item === 'object' ? item.name : '')
        .filter(name => typeof name === 'string' && name !== '')
      const addressStudentNames = Object.keys(addressBook.studentAddresses)
      const commuteStudentNames = Array.from(new Set([
        ...recordStudentNames,
        ...addressStudentNames,
      ])).sort((left, right) => left.localeCompare(right, 'zh'))
      const selectedCommuteStudent = commuteStudentNames.includes(commuteStudent)
        ? commuteStudent
        : ''
      const selectedStudentAddress = selectedCommuteStudent !== ''
        && typeof addressBook.studentAddresses[selectedCommuteStudent] === 'string'
        ? addressBook.studentAddresses[selectedCommuteStudent]
        : ''
      const addressBookCanSave = !addressBookLoading && addressBookError === ''
      const savedAddressOptions = Array.from(new Set([
        ...addressBook.commonAddresses,
        ...Object.values(addressBook.studentAddresses),
      ]))

      function changeOrigin(value) {
        setOrigin(value)
        setResult(null)
        setError('')
      }

      function changeDestination(value) {
        setDestination(value)
        setResult(null)
        setError('')
      }

      function selectCommuteStudent(name) {
        setCommuteStudent(name)
        setAddressNotice(null)
        setResult(null)
        setError('')
        if (name === '') return
        const address = addressBook.studentAddresses[name]
        setDestination(typeof address === 'string' ? address : '')
      }

      function rememberCommuteAddresses(originValue, destinationValue) {
        if (!addressBookCanSave) return
        const nextCommon = addressBook.commonAddresses.slice()
        let changed = false
        if (originValue !== '' && !nextCommon.includes(originValue)) {
          nextCommon.push(originValue)
          changed = true
        }
        const nextStudent = { ...addressBook.studentAddresses }
        if (
          selectedCommuteStudent !== ''
          && destinationValue !== ''
          && nextStudent[selectedCommuteStudent] !== destinationValue
        ) {
          nextStudent[selectedCommuteStudent] = destinationValue
          changed = true
        }
        if (!changed) return
        const next = { commonAddresses: nextCommon, studentAddresses: nextStudent }
        setAddressBook(next)
        saveAddressBook(next).then((data) => {
          if (alive.current) setAddressBook(normalizeAddressBookResponse(data))
        }, (saveError) => {
          if (alive.current) {
            setAddressNotice({ tone: 'error', text: errorText(saveError, t('commuteAddressSaveFailed')) })
          }
        })
      }

      async function handleSaveStudentAddress() {
        if (
          addressSaving
          || busy
          || keySaving
          || !addressBookCanSave
          || selectedCommuteStudent === ''
          || destination.trim() === ''
        ) {
          return
        }
        const next = {
          commonAddresses: addressBook.commonAddresses.slice(),
          studentAddresses: {
            ...addressBook.studentAddresses,
            [selectedCommuteStudent]: destination.trim(),
          },
        }
        setAddressSaving(true)
        setAddressNotice(null)
        try {
          const data = await saveAddressBook(next)
          if (!alive.current) return
          setAddressBook(normalizeAddressBookResponse(data))
          setAddressNotice({ tone: 'success', text: t('commuteAddressSaved') })
        } catch (saveError) {
          if (alive.current) {
            setAddressNotice({ tone: 'error', text: errorText(saveError, t('commuteAddressSaveFailed')) })
          }
        } finally {
          if (alive.current) setAddressSaving(false)
        }
      }

      async function evaluate(originValue, destinationValue) {
        setKeyNotice('')
        setBusy(true)
        setError('')
        setResult(null)
        try {
          const data = await evaluateCommute({
            origin: originValue,
            destination: destinationValue,
          })
          if (!alive.current) return
          setResult(data)
        } catch (requestError) {
          if (alive.current) {
            setError(errorText(requestError, t('commuteFailed')))
          }
        } finally {
          if (alive.current) setBusy(false)
        }
      }

      async function handleSubmit(event) {
        event.preventDefault()
        if (busy || keySaving || addressSaving) return
        const originValue = origin.trim()
        const destinationValue = destination.trim()
        if (originValue === '') {
          setError(t('commuteRequiredOrigin'))
          return
        }
        if (destinationValue === '') {
          setError(t('commuteRequiredDestination'))
          return
        }
        rememberCommuteAddresses(originValue, destinationValue)
        await evaluate(originValue, destinationValue)
      }

      async function handleSaveKey() {
        if (keySaving || busy || addressSaving) return
        const key = keyValue.trim()
        if (key === '') {
          setKeyError(t('commuteAmapKeyRequired'))
          return
        }
        setKeySaving(true)
        setKeyError('')
        setKeyNotice('')
        try {
          const data = await saveMapToolsKey(key)
          if (!alive.current) return
          if (data === null || typeof data !== 'object' || data.hasAmapKey !== true) {
            throw new Error(t('commuteKeySaveFailed'))
          }
          setKeyValue('')
          setKeyNotice(t('commuteKeySaved'))
          const originValue = origin.trim()
          const destinationValue = destination.trim()
          if (originValue !== '' && destinationValue !== '') {
            await evaluate(originValue, destinationValue)
          }
        } catch (requestError) {
          if (alive.current) {
            setKeyError(errorText(requestError, t('commuteKeySaveFailed')))
          }
        } finally {
          if (alive.current) setKeySaving(false)
        }
      }

      const modes = result !== null && Array.isArray(result.modes) ? result.modes : []
      const successfulDurations = modes.filter(mode => (
        mode !== null
        && typeof mode === 'object'
        && mode.status === 'ok'
        && Number.isFinite(mode.durationS)
        && mode.durationS > 0
      ))
      const fastest = successfulDurations.length > 0
        ? successfulDurations.reduce((best, mode) => mode.durationS < best.durationS ? mode : best)
        : null
      const maxDuration = successfulDurations.reduce(
        (maximum, mode) => Math.max(maximum, mode.durationS),
        0,
      )
      const anySuccess = modes.some(mode => mode !== null && typeof mode === 'object' && mode.status === 'ok')
      const anyNeedsAmap = modes.some(mode => (
        mode !== null
        && typeof mode === 'object'
        && mode.status === 'error'
        && mode.needsAmapKey === true
      ))
      const geocode = result !== null && result.geocode !== null && typeof result.geocode === 'object'
        ? result.geocode
        : null
      const geocodeErrors = geocode === null
        ? []
        : [geocode.origin, geocode.destination].filter(item => (
          item !== null && typeof item === 'object' && item.status === 'error'
        ))
      const anyGeocodeError = geocodeErrors.length > 0
      const geocodeNeedsAmap = geocodeErrors.some(item => item.needsAmapKey === true)
      const showKeyForm = anyNeedsAmap || geocodeNeedsAmap
      let verdict = null
      if (result !== null && !anyGeocodeError) {
        if (fastest !== null) {
          const minutes = Math.max(1, Math.round(fastest.durationS / 60))
          const mode = t(COMMUTE_MODE_LABELS[fastest.mode] ?? 'commuteTransit')
          const recommended = fastest.durationS <= COMMUTE_RECOMMEND_LIMIT_SECONDS
          verdict = {
            tone: recommended ? 'positive' : 'negative',
            text: t(recommended ? 'commuteVerdictGo' : 'commuteVerdictNo', { minutes, mode }),
          }
        } else if (anySuccess) {
          verdict = { tone: 'neutral', text: t('commuteVerdictNoDuration') }
        } else {
          verdict = { tone: 'negative', text: t('commuteVerdictUnavailable') }
        }
      }

      function renderModeCard(mode, index) {
        if (mode === null || typeof mode !== 'object') return null
        const modeKey = COMMUTE_MODE_LABELS[mode.mode] ?? 'commuteTransit'
        const ok = mode.status === 'ok'
        const isFastest = ok && fastest !== null && fastest.mode === mode.mode
        const durationText = ok ? formatCommuteDuration(mode.durationS, t) : ''
        const distanceText = ok ? formatCommuteDistance(mode.distanceM, t) : ''
        const providerText = ok ? commuteProviderLabel(mode.provider, t) : ''
        const barPercent = ok && Number.isFinite(mode.durationS) && mode.durationS > 0 && maxDuration > 0
          ? Math.max(6, Math.round((mode.durationS / maxDuration) * 100))
          : 0
        return h('div', {
          key: `${mode.mode}-${index}`,
          className: 'tutor-commute-card',
          'data-fastest': isFastest ? 'true' : undefined,
        },
        h('div', { className: 'tutor-commute-head' },
          h('span', { className: 'tutor-commute-mode' }, t(modeKey)),
          isFastest ? h('span', { className: 'tutor-badge' }, t('commuteFastest')) : null),
        ok
          ? h(React.Fragment, null,
            h('p', { className: 'tutor-commute-duration' }, durationText),
            distanceText !== '' ? h('p', { className: 'tutor-commute-distance' }, distanceText) : null,
            providerText !== ''
              ? h('p', { className: 'tutor-commute-provider' },
                t('commuteProviderLine', { provider: providerText }))
              : null,
            typeof mode.notice === 'string' && mode.notice !== ''
              ? h('p', { className: 'tutor-commute-notice' }, mode.notice)
              : null,
            barPercent > 0
              ? h('div', { className: 'tutor-commute-bar' },
                h('span', { style: { width: `${barPercent}%` } }))
              : null)
          : h('p', { className: 'tutor-commute-error' }, mode.error || t('commuteFailed')))
      }

      function renderGeocodeLine(labelKey, entry) {
        if (entry === null || entry === undefined || typeof entry !== 'object') return null
        const label = t(labelKey)
        if (entry.status === 'error') {
          return h('p', {
            className: 'tutor-geocode-line',
            'data-tone': 'error',
            role: 'alert',
          }, t('commuteGeocodeFailure', {
            label,
            error: typeof entry.error === 'string' && entry.error !== '' ? entry.error : t('commuteFailed'),
          }))
        }
        const location = Array.isArray(entry.location) ? entry.location : []
        const coords = location.length >= 2 ? `${location[0]}, ${location[1]}` : ''
        if (entry.provider === 'inline') {
          return h('p', { className: 'tutor-geocode-line' },
            t('commuteGeocodeInline', {
              label,
              coords: typeof entry.formatted === 'string' && entry.formatted !== '' ? entry.formatted : coords,
            }))
        }
        if (location.length < 2) {
          return h('p', { className: 'tutor-geocode-line', 'data-tone': 'error', role: 'alert' },
            t('commuteGeocodeFailure', {
              label,
              error: t('commuteFailed'),
            }))
        }
        return h('p', { className: 'tutor-geocode-line' },
          t('commuteGeocodeSuccess', {
            label,
            formatted: typeof entry.formatted === 'string' && entry.formatted !== ''
              ? entry.formatted
              : (typeof entry.query === 'string' ? entry.query : ''),
            lng: location[0],
            lat: location[1],
          }))
      }

      return h('div', { className: 'tutor-commute-panel' },
        h('form', {
          className: 'tutor-card',
          onSubmit: handleSubmit,
          noValidate: true,
        },
        h('h2', { className: 'tutor-form-title' }, t('commuteTitle')),
        h('p', { className: 'tutor-hint' }, t('commuteIntro')),
        h('div', { className: 'tutor-form-grid' },
          h('div', { className: 'tutor-field tutor-field-wide' },
            h('label', { className: 'tutor-label', htmlFor: 'tutor-commute-student' }, t('commuteStudentLabel')),
            h('select', {
              id: 'tutor-commute-student',
              className: 'tutor-input',
              value: selectedCommuteStudent,
              disabled: busy || keySaving || addressSaving || addressBookLoading,
              onChange: (event) => selectCommuteStudent(event.target.value),
            },
            h('option', { value: '' }, t('commuteStudentPlaceholder')),
            commuteStudentNames.map(name => h('option', { key: name, value: name }, name))),
            selectedCommuteStudent !== '' && selectedStudentAddress === ''
              ? h('p', { className: 'tutor-hint' }, t('commuteNoStudentAddress'))
              : null),
          h('div', { className: 'tutor-field' },
            h('label', { className: 'tutor-label', htmlFor: 'tutor-commute-origin' }, t('commuteOriginLabel')),
            h('input', {
              id: 'tutor-commute-origin',
              className: 'tutor-input',
              type: 'text',
              value: origin,
              disabled: busy || keySaving || addressSaving,
              onChange: (event) => changeOrigin(event.target.value),
              placeholder: t('commutePlaceholder'),
              maxLength: 200,
              list: 'tutor-commute-address-options',
              autoComplete: 'off',
              spellCheck: false,
            })),
          h('div', { className: 'tutor-field' },
            h('label', { className: 'tutor-label', htmlFor: 'tutor-commute-destination' }, t('commuteDestinationLabel')),
            h('input', {
              id: 'tutor-commute-destination',
              className: 'tutor-input',
              type: 'text',
              value: destination,
              disabled: busy || keySaving || addressSaving,
              onChange: (event) => changeDestination(event.target.value),
              placeholder: t('commutePlaceholder'),
              maxLength: 200,
              list: 'tutor-commute-address-options',
              autoComplete: 'off',
              spellCheck: false,
            })),
          h('p', { className: 'tutor-hint tutor-field-wide' }, t('commuteHint')),
          h('p', { className: 'tutor-hint tutor-field-wide' }, t('commuteCommonAddressHint'))),
        h('datalist', { id: 'tutor-commute-address-options' },
          savedAddressOptions.map(address => h('option', { key: address, value: address }))),
        addressBookError !== ''
          ? h('p', { className: 'tutor-notice', role: 'status' }, addressBookError)
          : null,
        h('div', { className: 'tutor-actions' },
          h('button', {
            className: 'tutor-save',
            type: 'submit',
            disabled: busy || keySaving || addressSaving,
          }, busy ? t('commuteBusy') : t('commuteButton')),
          h('button', {
            className: 'tutor-secondary',
            type: 'button',
            disabled: addressSaving
              || busy
              || keySaving
              || !addressBookCanSave
              || selectedCommuteStudent === ''
              || destination.trim() === '',
            onClick: handleSaveStudentAddress,
          }, addressSaving ? t('saving') : t('commuteSaveStudentAddress'))),
        addressNotice !== null
          ? h('p', {
            className: 'tutor-notice',
            role: addressNotice.tone === 'error' ? 'alert' : 'status',
            'aria-live': 'polite',
            'data-tone': addressNotice.tone,
          }, addressNotice.text)
          : null),
        error !== ''
          ? h('p', {
            className: 'tutor-notice tutor-record-notice',
            role: 'alert',
            'aria-live': 'polite',
            'data-tone': 'error',
          }, error)
          : null,
        result !== null
          ? h('section', {
            className: 'tutor-records-section',
            'aria-labelledby': 'tutor-commute-result-heading',
          },
          h('div', { className: 'tutor-section-head' },
            h('h2', {
              id: 'tutor-commute-result-heading',
              className: 'tutor-section-title',
            }, t('commuteResultTitle'))),
          h('p', { className: 'tutor-commute-summary-meta' },
            t('commuteResultMeta', {
              origin: typeof result.origin === 'string' && result.origin !== '' ? result.origin : origin,
              destination: typeof result.destination === 'string' && result.destination !== ''
                ? result.destination
                : destination,
            })),
          geocode !== null
            ? h('div', { className: 'tutor-geocode' },
              h('h3', { className: 'tutor-geocode-title' }, t('commuteGeocodeTitle')),
              renderGeocodeLine('commuteOriginLabel', geocode.origin),
              renderGeocodeLine('commuteDestinationLabel', geocode.destination))
            : null,
          showKeyForm
            ? h('div', { className: 'tutor-callout' },
              h('strong', null, t('commuteAmapNeededTitle')),
              h('p', null, t('commuteAmapNeededBody')),
              h('p', { className: 'tutor-hint' },
                h('a', {
                  href: 'https://console.amap.com/dev/key/app',
                  target: '_blank',
                  rel: 'noreferrer',
                }, t('commuteAmapApply')),
                ' ',
                t('commuteAmapApplyHint')),
              h('div', { className: 'tutor-field' },
                h('label', { className: 'tutor-label', htmlFor: 'tutor-commute-amap-key' }, t('commuteAmapKeyLabel')),
                h('input', {
                  id: 'tutor-commute-amap-key',
                  className: 'tutor-input',
                  type: 'password',
                  value: keyValue,
                  disabled: keySaving,
                  onChange: (event) => {
                    setKeyValue(event.target.value)
                    setKeyError('')
                  },
                  placeholder: t('commuteAmapKeyPlaceholder'),
                  maxLength: 300,
                  autoComplete: 'off',
                  spellCheck: false,
                  'aria-describedby': 'tutor-commute-amap-key-hint',
                })),
              h('p', {
                id: 'tutor-commute-amap-key-hint',
                className: 'tutor-hint',
              }, t('commuteAmapKeyHint')),
              h('div', { className: 'tutor-actions' },
                h('button', {
                  className: 'tutor-save',
                  type: 'button',
                  disabled: keySaving || busy || keyValue.trim() === '',
                  onClick: handleSaveKey,
                }, keySaving ? t('commuteSavingKey') : t('commuteSaveKey'))),
              keyNotice !== ''
                ? h('p', {
                  className: 'tutor-notice',
                  role: 'status',
                  'aria-live': 'polite',
                  'data-tone': 'success',
                }, keyNotice)
                : null,
              keyError !== ''
                ? h('p', {
                  className: 'tutor-notice',
                  role: 'alert',
                  'aria-live': 'polite',
                  'data-tone': 'error',
                }, keyError)
                : null)
            : null,
          anyGeocodeError
            ? h('p', { className: 'tutor-notice', role: 'status' }, t('commuteGeocodeBlocked'))
            : h(React.Fragment, null,
              verdict !== null
                ? h('div', {
                  className: 'tutor-commute-verdict',
                  'data-tone': verdict.tone,
                  role: 'status',
                },
                h('p', { className: 'tutor-commute-verdict-text' }, verdict.text),
                fastest !== null
                  ? h('p', { className: 'tutor-commute-verdict-note' }, t('commuteVerdictNote'))
                  : null)
                : null,
              h('div', { className: 'tutor-commute-grid' }, modes.map(renderModeCard))),
          )
          : null)
    }

    function SchedulePanel({ t, students, listSchedule, saveSchedule }) {
      const [entries, setEntries] = React.useState([])
      const [loading, setLoading] = React.useState(true)
      const [loadError, setLoadError] = React.useState('')
      const [reloadToken, setReloadToken] = React.useState(0)
      const [weekday, setWeekday] = React.useState('1')
      const [time, setTime] = React.useState('09:00')
      const [student, setStudent] = React.useState('')
      const [saving, setSaving] = React.useState(false)
      const [notice, setNotice] = React.useState(null)
      const alive = React.useRef(true)

      const studentNames = Array.from(new Set([
        ...(Array.isArray(students) ? students : [])
          .map(item => item !== null && typeof item === 'object' ? item.name : ''),
        ...entries
          .map(entry => entry !== null && typeof entry === 'object' ? entry.student : ''),
      ])).filter(name => typeof name === 'string' && name !== '')
        .sort((left, right) => left.localeCompare(right, 'zh'))
      const canEdit = !loading && loadError === ''

      React.useEffect(() => {
        alive.current = true
        return () => {
          alive.current = false
        }
      }, [])

      React.useEffect(() => {
        const controller = new AbortController()
        setLoading(true)
        setLoadError('')
        listSchedule(controller.signal).then((data) => {
          if (!alive.current || controller.signal.aborted) return
          setEntries(Array.isArray(data.entries) ? sortScheduleEntries(data.entries) : [])
          setLoading(false)
        }, (error) => {
          if (!alive.current || controller.signal.aborted) return
          setLoadError(errorText(error, t('scheduleLoadFailed')))
          setLoading(false)
        })
        return () => controller.abort()
      }, [reloadToken])

      async function handleAdd(event) {
        event.preventDefault()
        if (saving || !canEdit) return
        const weekdayValue = Number(weekday)
        const timeValue = time.trim()
        const studentValue = student.trim()
        if (!Number.isInteger(weekdayValue) || weekdayValue < 1 || weekdayValue > 7 || timeValue === '' || studentValue === '') {
          setNotice({ tone: 'error', text: t('scheduleRequired') })
          return
        }
        const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
        const nextEntries = sortScheduleEntries([
          ...entries,
          { id, weekday: weekdayValue, time: timeValue, student: studentValue },
        ])
        setSaving(true)
        setNotice(null)
        try {
          const data = await saveSchedule({ entries: nextEntries })
          if (!alive.current) return
          setEntries(Array.isArray(data.entries) ? data.entries : nextEntries)
          setStudent('')
          setLoadError('')
          setNotice({ tone: 'success', text: t('scheduleSaved') })
        } catch (error) {
          if (alive.current) {
            setNotice({ tone: 'error', text: errorText(error, t('scheduleSaveFailed')) })
          }
        } finally {
          if (alive.current) setSaving(false)
        }
      }

      async function handleDelete(id) {
        if (saving || !canEdit) return
        const nextEntries = entries.filter(entry => entry.id !== id)
        setSaving(true)
        setNotice(null)
        try {
          const data = await saveSchedule({ entries: nextEntries })
          if (!alive.current) return
          setEntries(Array.isArray(data.entries) ? data.entries : nextEntries)
          setLoadError('')
          setNotice({ tone: 'success', text: t('scheduleDeleted') })
        } catch (error) {
          if (alive.current) {
            setNotice({ tone: 'error', text: errorText(error, t('scheduleDeleteFailed')) })
          }
        } finally {
          if (alive.current) setSaving(false)
        }
      }

      function renderFailure() {
        return h('div', { className: 'tutor-failure', role: 'alert' },
          h('p', null, loadError),
          h('button', {
            type: 'button',
            className: 'tutor-secondary',
            disabled: saving,
            onClick: () => setReloadToken(value => value + 1),
          }, t('retry')))
      }

      return h('div', { className: 'tutor-schedule-panel' },
        h('form', {
          className: 'tutor-card',
          onSubmit: handleAdd,
          noValidate: true,
        },
        h('h2', { className: 'tutor-form-title' }, t('scheduleTitle')),
        h('p', { className: 'tutor-hint' }, t('scheduleIntro')),
        h('div', { className: 'tutor-form-grid' },
          h('div', { className: 'tutor-field' },
            h('label', { className: 'tutor-label', htmlFor: 'tutor-schedule-weekday' }, t('scheduleWeekdayLabel')),
            h('select', {
              id: 'tutor-schedule-weekday',
              className: 'tutor-input',
              value: weekday,
              disabled: saving || !canEdit,
              onChange: (event) => setWeekday(event.target.value),
            }, [1, 2, 3, 4, 5, 6, 7].map(day => h('option', {
              key: day,
              value: String(day),
            }, t(`weekday${day}`))))),
          h('div', { className: 'tutor-field' },
            h('label', { className: 'tutor-label', htmlFor: 'tutor-schedule-time' }, t('scheduleTimeLabel')),
            h('input', {
              id: 'tutor-schedule-time',
              className: 'tutor-input',
              type: 'time',
              value: time,
              disabled: saving || !canEdit,
              onChange: (event) => setTime(event.target.value),
            })),
          h(StudentNameField, {
            t,
            idPrefix: 'tutor-schedule',
            existingNames: studentNames,
            value: student,
            onChange: setStudent,
            disabled: saving || !canEdit,
            showHint: true,
          })),
        h('div', { className: 'tutor-actions' },
          h('button', {
            className: 'tutor-save',
            type: 'submit',
            disabled: saving || !canEdit,
          }, saving ? t('saving') : t('scheduleAdd')))),
        notice !== null
          ? h('p', {
            className: 'tutor-notice',
            role: notice.tone === 'error' ? 'alert' : 'status',
            'aria-live': 'polite',
            'data-tone': notice.tone,
          }, notice.text)
          : null,
        h('section', {
          className: 'tutor-records-section',
          'aria-labelledby': 'tutor-schedule-list-heading',
        },
        h('div', { className: 'tutor-section-head' },
          h('h2', {
            id: 'tutor-schedule-list-heading',
            className: 'tutor-section-title',
          }, t('scheduleListTitle')),
          h('span', { className: 'tutor-count' }, t('scheduleCount', { count: entries.length }))),
        loadError !== '' ? renderFailure() : null,
        loading && entries.length === 0
          ? h('p', { className: 'tutor-state', role: 'status' }, t('scheduleLoading'))
          : entries.length === 0
            ? h('p', { className: 'tutor-empty' }, t('scheduleEmpty'))
            : h('ul', { className: 'tutor-records', 'aria-label': t('scheduleListTitle') },
              sortScheduleEntries(entries).map(entry => h('li', {
                key: entry.id,
                className: 'tutor-record',
              },
              h('div', { className: 'tutor-record-head' },
                h('span', { className: 'tutor-record-name' },
                  `${t(scheduleWeekdayKey(entry.weekday))} ${entry.time}`),
                h('button', {
                  className: 'tutor-text-button',
                  type: 'button',
                  'data-danger': true,
                  disabled: saving || !canEdit,
                  onClick: () => handleDelete(entry.id),
                }, t('delete'))),
              h('div', { className: 'tutor-record-section' },
                h('span', { className: 'tutor-record-label' }, t('scheduleStudentLabel')),
                h('p', { className: 'tutor-record-content' }, entry.student)))))))
    }

    function RecordsPage({
      t,
      listRecords,
      addRecord,
      updateRecord,
      deleteRecord,
      generateNextPlan,
      listPreps,
      generatePrep,
      savePrep,
      updatePrep,
      deletePrep,
      evaluateCommute,
      saveMapToolsKey,
      listAddressBook,
      saveAddressBook,
      listSchedule,
      saveSchedule,
    }) {
      const [students, setStudents] = React.useState([])
      const [directoryPath, setDirectoryPath] = React.useState('')
      const [loading, setLoading] = React.useState(true)
      const [loadError, setLoadError] = React.useState('')
      const [reloadToken, setReloadToken] = React.useState(0)
      const [activeTab, setActiveTab] = React.useState('records')
      const [viewStudent, setViewStudent] = React.useState('')
      const [student, setStudent] = React.useState('')
      const [lessonAt, setLessonAt] = React.useState(() => currentDateTimeInputValue())
      const [lessonContent, setLessonContent] = React.useState('')
      const [weakPoint, setWeakPoint] = React.useState('')
      const [nextPlan, setNextPlan] = React.useState('')
      const [planBusy, setPlanBusy] = React.useState(false)
      const [saving, setSaving] = React.useState(false)
      const [editing, setEditing] = React.useState(null)
      const [deleting, setDeleting] = React.useState(null)
      const [recordBusy, setRecordBusy] = React.useState(false)
      const [recordNotice, setRecordNotice] = React.useState(null)
      const [notice, setNotice] = React.useState(null)
      const alive = React.useRef(true)
      const loadSequence = React.useRef(0)
      const mutationGuard = React.useRef(false)
      const pageRef = React.useRef(null)

      function selectTab(tab) {
        setActiveTab(tab)
        if (pageRef.current !== null) pageRef.current.scrollTop = 0
      }

      React.useEffect(() => {
        alive.current = true
        return () => {
          alive.current = false
        }
      }, [])

      React.useEffect(() => {
        const controller = new AbortController()
        const sequence = ++loadSequence.current
        setLoading(true)
        setLoadError('')

        listRecords(controller.signal).then((data) => {
          if (!alive.current || controller.signal.aborted || sequence !== loadSequence.current) return
          const nextStudents = Array.isArray(data.students) ? data.students : []
          setStudents(nextStudents)
          if (typeof data.directoryPath === 'string') setDirectoryPath(data.directoryPath)
          setViewStudent(previous => {
            if (previous !== '' && nextStudents.some(item => item.name === previous)) return previous
            return nextStudents.length > 0 ? nextStudents[0].name : ''
          })
          setEditing(null)
          setDeleting(null)
          setRecordNotice(null)
          setLoading(false)
        }, (error) => {
          if (controller.signal.aborted || !alive.current || sequence !== loadSequence.current) return
          setLoading(false)
          setLoadError(errorText(error, t('loadFailed')))
        })

        return () => {
          controller.abort()
        }
      }, [reloadToken])

      const selectedStudent = students.find(item => item.name === viewStudent) ?? null
      const selectedRecords = selectedStudent !== null && Array.isArray(selectedStudent.records)
        ? selectedStudent.records
        : []
      const anyBusy = saving || recordBusy || planBusy
      const formLocked = anyBusy || editing !== null || deleting !== null
      const studentNames = students
        .map(item => item !== null && typeof item === 'object' ? item.name : '')
        .filter(name => typeof name === 'string' && name !== '')

      async function handleSubmit(event) {
        event.preventDefault()
        if (mutationGuard.current) return

        const name = student.trim()
        const lesson = lessonAt.trim()
        const content = lessonContent.trim()
        const weak = weakPoint.trim()
        if (name === '') {
          setNotice({ tone: 'error', text: t('requiredStudent') })
          return
        }
        if (lesson === '') {
          setNotice({ tone: 'error', text: t('requiredLessonTime') })
          return
        }
        if (content === '') {
          setNotice({ tone: 'error', text: t('requiredContent') })
          return
        }
        if (weak === '') {
          setNotice({ tone: 'error', text: t('requiredWeakPoint') })
          return
        }

        mutationGuard.current = true
        // A save returns the whole snapshot, so any in-flight read would be stale.
        loadSequence.current += 1
        setLoading(false)
        setLoadError('')
        setSaving(true)
        setNotice(null)
        try {
          const data = await addRecord({
            student: name,
            lessonAt: lesson,
            lessonContent: content,
            weakPoint: weak,
            lessonStatus: '',
            lessonSummary: '',
            nextPlan: nextPlan.trim(),
          })
          if (!alive.current) return
          const nextStudents = Array.isArray(data.students) ? data.students : []
          setStudents(nextStudents)
          if (typeof data.directoryPath === 'string') setDirectoryPath(data.directoryPath)
          setViewStudent(typeof data.savedStudent === 'string' && data.savedStudent !== ''
            ? data.savedStudent
            : name)
          setStudent('')
          setLessonAt(currentDateTimeInputValue())
          setLessonContent('')
          setWeakPoint('')
          setNextPlan('')
          setLoadError('')
          setNotice({ tone: 'success', text: t('saved') })
        } catch (error) {
          if (!alive.current) return
          setNotice({ tone: 'error', text: errorText(error, t('saveFailed')) })
          setReloadToken((value) => value + 1)
        } finally {
          mutationGuard.current = false
          if (alive.current) setSaving(false)
        }
      }

      async function handleGeneratePlanFromForm() {
        if (mutationGuard.current || planBusy) return
        const content = lessonContent.trim()
        const weak = weakPoint.trim()
        if (content === '') {
          setNotice({ tone: 'error', text: t('requiredContent') })
          return
        }
        if (weak === '') {
          setNotice({ tone: 'error', text: t('requiredWeakPoint') })
          return
        }

        mutationGuard.current = true
        setPlanBusy(true)
        setNotice(null)
        try {
          const data = await generateNextPlan({
            lessonContent: content,
            weakPoint: weak,
            lessonStatus: '',
            lessonSummary: '',
          })
          if (!alive.current) return
          if (typeof data.plan === 'string') setNextPlan(data.plan)
          setNotice({ tone: 'success', text: t('planGenerated') })
        } catch (error) {
          if (!alive.current) return
          setNotice({ tone: 'error', text: errorText(error, t('planFailed')) })
        } finally {
          mutationGuard.current = false
          if (alive.current) setPlanBusy(false)
        }
      }

      function beginEdit(record) {
        if (mutationGuard.current) return
        setEditing(record)
        setDeleting(null)
        setRecordNotice(null)
        setNotice(null)
      }

      function selectViewStudent(name) {
        setViewStudent(name)
        setEditing(null)
        setDeleting(null)
        setRecordNotice(null)
        setNotice(null)
      }

      function beginDelete(record) {
        if (mutationGuard.current) return
        setDeleting(record)
        setEditing(null)
        setRecordNotice(null)
        setNotice(null)
      }

      function cancelRecordChange() {
        if (recordBusy) return
        setEditing(null)
        setDeleting(null)
      }

      async function saveEdit(input) {
        if (mutationGuard.current) throw new Error(t('editFailed'))
        mutationGuard.current = true
        loadSequence.current += 1
        setLoading(false)
        setLoadError('')
        setRecordNotice(null)
        setRecordBusy(true)
        try {
          const data = await updateRecord(input)
          if (!alive.current) return
          const nextStudents = Array.isArray(data.students) ? data.students : []
          setStudents(nextStudents)
          if (typeof data.directoryPath === 'string') setDirectoryPath(data.directoryPath)
          setViewStudent(typeof data.savedStudent === 'string' && data.savedStudent !== ''
            ? data.savedStudent
            : input.nextStudent)
          setEditing(null)
          setDeleting(null)
          setLoadError('')
          setRecordNotice({ tone: 'success', text: t('savedEdit') })
        } finally {
          mutationGuard.current = false
          if (alive.current) setRecordBusy(false)
        }
      }

      async function confirmDelete() {
        if (deleting === null || mutationGuard.current) return
        const target = deleting
        mutationGuard.current = true
        loadSequence.current += 1
        setLoading(false)
        setLoadError('')
        setRecordNotice(null)
        setRecordBusy(true)
        try {
          const data = await deleteRecord({
            student: target.student,
            line: target.line,
            expectedRaw: target.raw,
          })
          if (!alive.current) return
          const nextStudents = Array.isArray(data.students) ? data.students : []
          setStudents(nextStudents)
          if (typeof data.directoryPath === 'string') setDirectoryPath(data.directoryPath)
          setViewStudent(previous => {
            if (previous !== '' && nextStudents.some(item => item.name === previous)) return previous
            return nextStudents.length > 0 ? nextStudents[0].name : ''
          })
          setEditing(null)
          setDeleting(null)
          setLoadError('')
          setRecordNotice({ tone: 'success', text: t('deleted') })
        } catch (error) {
          if (alive.current) {
            setRecordNotice({ tone: 'error', text: errorText(error, t('deleteFailed')) })
          }
        } finally {
          mutationGuard.current = false
          if (alive.current) setRecordBusy(false)
        }
      }

      function renderFailure() {
        return h('div', { className: 'tutor-failure', role: 'alert' },
          h('p', null, loadError),
          h('button', {
            type: 'button',
            className: 'tutor-secondary',
            disabled: formLocked,
            onClick: () => setReloadToken((value) => value + 1),
          }, t('retry')))
      }

      function renderSection(label, value) {
        if (typeof value !== 'string' || value === '') return null
        return h('div', { className: 'tutor-record-section' },
          h('span', { className: 'tutor-record-label' }, label),
          h('p', { className: 'tutor-record-content' }, value))
      }

      function renderRecords() {
        if (loading && students.length === 0) {
          return h('p', { className: 'tutor-state', role: 'status' }, t('loading'))
        }
        if (loadError !== '' && students.length === 0) {
          return renderFailure()
        }
        if (students.length === 0 || selectedStudent === null || selectedRecords.length === 0) {
          return h('p', { className: 'tutor-empty' }, t('empty'))
        }

        return h(React.Fragment, null,
          loadError !== '' ? renderFailure() : null,
          h('ul', { className: 'tutor-records', 'aria-label': t('recordsTitle') },
            selectedRecords.map((record, index) => {
              const name = record !== null && typeof record === 'object' && typeof record.student === 'string'
                ? record.student
                : ''
              const storedTimestamp = record !== null && typeof record === 'object' && typeof record.timestamp === 'string'
                ? record.timestamp
                : ''
              const valid = record !== null && typeof record === 'object' && record.valid !== false
              const raw = record !== null && typeof record === 'object' && typeof record.raw === 'string'
                ? record.raw
                : ''
              const line = record !== null && typeof record === 'object' && Number.isInteger(record.line)
                ? record.line
                : -1
              const displayName = name !== ''
                ? name
                : selectedStudent.name !== '' ? selectedStudent.name : t('malformedRecord')
              const isEditing = editing !== null
                && editing.student === selectedStudent.name
                && editing.line === line
                && editing.raw === raw
              const isDeleting = deleting !== null
                && deleting.student === selectedStudent.name
                && deleting.line === line
                && deleting.raw === raw
              if (isEditing) {
                return h('li', { key: `${line}-${index}`, className: 'tutor-record' },
                  h(RecordEditor, {
                    key: `${line}-${raw}`,
                    record,
                    t,
                    busy: anyBusy,
                    existingStudents: studentNames,
                    onSave: saveEdit,
                    onCancel: cancelRecordChange,
                    onGeneratePlan: generateNextPlan,
                  }))
              }

              return h('li', { key: `${line}-${index}`, className: 'tutor-record' },
                h('div', { className: 'tutor-record-head' },
                  h('span', { className: 'tutor-record-name' }, displayName),
                  storedTimestamp !== '' ? h('span', { className: 'tutor-record-date' }, storedTimestamp) : null),
                valid
                  ? h(React.Fragment, null,
                    renderSection(t('contentLabel'), record.lessonContent),
                    renderSection(t('weakPointFieldLabel'), record.weakPoint),
                    !record.weakPoint
                      ? renderSection(t('legacyFeedbackLabel'), [
                        record.lessonStatus ? `${t('statusLabel')}：${record.lessonStatus}` : '',
                        record.lessonSummary ? `${t('summaryLabel')}：${record.lessonSummary}` : '',
                      ].filter(Boolean).join('\n'))
                      : null,
                    renderSection(t('nextPlan'), record.nextPlan))
                  : h('p', { className: 'tutor-record-content' }, raw !== '' ? raw : t('malformedRecord')),
                isDeleting
                  ? h('div', { className: 'tutor-delete-confirm', 'aria-live': 'polite' },
                    h('p', null, t('deleteConfirm')),
                    h('div', { className: 'tutor-actions' },
                      h('button', {
                        className: 'tutor-secondary',
                        type: 'button',
                        disabled: anyBusy,
                        onClick: cancelRecordChange,
                      }, t('cancel')),
                      h('button', {
                        className: 'tutor-danger',
                        type: 'button',
                        disabled: anyBusy,
                        onClick: confirmDelete,
                      }, recordBusy ? t('deleting') : t('delete'))))
                  : h('div', { className: 'tutor-record-actions' },
                    valid
                      ? h('button', {
                        className: 'tutor-text-button',
                        type: 'button',
                        disabled: formLocked || line < 0,
                        onClick: () => beginEdit(record),
                      }, t('edit'))
                      : null,
                    h('button', {
                      className: 'tutor-text-button',
                      type: 'button',
                      'data-danger': true,
                      disabled: formLocked || line < 0,
                      onClick: () => beginDelete(record),
                    }, t('delete'))))
            })))
      }

      return h(React.Fragment, null,
        h('style', null, pageCss),
        h('div', { ref: pageRef, className: 'tutor-page' },
          h('div', { className: 'tutor-shell' },
            h('header', { className: 'tutor-header', 'data-window-drag': '' },
              h('h1', { className: 'tutor-title' }, t('title')),
              h('p', { className: 'tutor-subtitle' }, t('subtitle'))),
            h('div', {
              className: 'tutor-tabs',
              role: 'group',
              'aria-label': t('areasLabel'),
            },
            h('button', {
              className: 'tutor-tab',
              type: 'button',
              'aria-pressed': activeTab === 'records',
              onClick: () => selectTab('records'),
            }, t('tabRecords')),
            h('button', {
              className: 'tutor-tab',
              type: 'button',
              'aria-pressed': activeTab === 'prep',
              onClick: () => selectTab('prep'),
            }, t('tabPrep')),
            h('button', {
              className: 'tutor-tab',
              type: 'button',
              'aria-pressed': activeTab === 'commute',
              onClick: () => selectTab('commute'),
            }, t('tabCommute')),
            h('button', {
              className: 'tutor-tab',
              type: 'button',
              'aria-pressed': activeTab === 'schedule',
              onClick: () => selectTab('schedule'),
            }, t('tabSchedule'))),
            h('div', { className: 'tutor-tab-panel', hidden: activeTab !== 'records' },
            h('form', {
              className: 'tutor-card',
              onSubmit: handleSubmit,
              noValidate: true,
            },
            h('h2', { className: 'tutor-form-title' }, t('newRecord')),
            h(StudentNameField, {
              t,
              idPrefix: 'tutor-records-add',
              existingNames: studentNames,
              value: student,
              onChange: setStudent,
              disabled: formLocked,
              showHint: true,
            }),
            h('div', { className: 'tutor-field' },
              h('label', { className: 'tutor-label', htmlFor: 'tutor-records-lesson-at' }, t('lessonTimeLabel')),
              h('input', {
                id: 'tutor-records-lesson-at',
                className: 'tutor-input',
                type: 'datetime-local',
                value: lessonAt,
                onChange: (event) => setLessonAt(event.target.value),
                step: 60,
                required: true,
                'aria-required': 'true',
                'aria-describedby': 'tutor-records-lesson-at-hint',
              }),
              h('p', {
                id: 'tutor-records-lesson-at-hint',
                className: 'tutor-hint',
              }, t('lessonTimeHint'))),
            h('div', {
              className: 'tutor-feedback-group',
              role: 'group',
              'aria-labelledby': 'tutor-records-feedback-group',
            },
            h('div', { id: 'tutor-records-feedback-group', className: 'tutor-group-title' }, t('feedbackGroup')),
            h('div', { className: 'tutor-field' },
              h('label', { className: 'tutor-label', htmlFor: 'tutor-records-content' }, t('contentLabel')),
              h('textarea', {
                id: 'tutor-records-content',
                className: 'tutor-textarea',
                value: lessonContent,
                onChange: (event) => setLessonContent(event.target.value),
                placeholder: t('contentPlaceholder'),
                maxLength: MAX_LESSON_SECTION_LENGTH,
                rows: 3,
                required: true,
                'aria-required': 'true',
              })),
            h('div', { className: 'tutor-field' },
              h('label', { className: 'tutor-label', htmlFor: 'tutor-records-weak-point' }, t('weakPointFieldLabel')),
              h('textarea', {
                id: 'tutor-records-weak-point',
                className: 'tutor-textarea',
                value: weakPoint,
                onChange: (event) => setWeakPoint(event.target.value),
                placeholder: t('weakPointPlaceholder'),
                maxLength: MAX_LESSON_SECTION_LENGTH,
                rows: 3,
                required: true,
                'aria-required': 'true',
              }))),
            h('div', { className: 'tutor-field' },
              h('div', { className: 'tutor-label-row' },
                h('div', { className: 'tutor-label-actions' },
                  h('label', { className: 'tutor-label', htmlFor: 'tutor-records-next-plan' }, t('nextPlanOptional')),
                  h('button', {
                    className: 'tutor-inline-button',
                    type: 'button',
                    disabled: formLocked,
                    onClick: handleGeneratePlanFromForm,
                  }, planBusy ? t('generatingPlan') : t('nextPlan'))),
                h('span', { className: 'tutor-counter' }, `${nextPlan.length}/${MAX_NEXT_PLAN_LENGTH}`)),
              h('textarea', {
                id: 'tutor-records-next-plan',
                className: 'tutor-textarea',
                value: nextPlan,
                onChange: (event) => setNextPlan(event.target.value),
                placeholder: t('nextPlanPlaceholder'),
                maxLength: MAX_NEXT_PLAN_LENGTH,
                rows: 3,
              }),
              h('p', { className: 'tutor-hint' }, t('nextPlanHint'))),
            h('div', { className: 'tutor-actions' },
              h('button', {
                className: 'tutor-save',
                type: 'submit',
                disabled: formLocked,
              }, saving ? t('saving') : t('save')),
              h('span', {
                className: 'tutor-notice',
                role: notice !== null && notice.tone === 'error' ? 'alert' : 'status',
                'aria-live': 'polite',
                'data-tone': notice === null ? undefined : notice.tone,
              }, notice === null ? '' : notice.text))),
            h('p', { className: 'tutor-path' },
              h('span', null, t('directoryLabel')),
              h('code', null, directoryPath !== '' ? directoryPath : t('pathUnavailable'))),
            h('section', { className: 'tutor-records-section', 'aria-labelledby': 'tutor-records-heading' },
              h('div', { className: 'tutor-section-head' },
                h('h2', { id: 'tutor-records-heading', className: 'tutor-section-title' },
                  selectedStudent !== null
                    ? t('recordsFor', { name: selectedStudent.name })
                    : t('recordsTitle')),
                h('div', { className: 'tutor-section-meta' },
                  h('span', { className: 'tutor-sort-note' }, t('sortNote')),
                  loading || loadError !== ''
                    ? null
                    : h('span', { className: 'tutor-count' }, t('count', { count: selectedRecords.length })))),
              students.length > 0
                ? h('div', { className: 'tutor-field tutor-filter-field' },
                  h('label', { className: 'tutor-label', htmlFor: 'tutor-records-filter-student' }, t('filterStudentLabel')),
                  h('select', {
                    id: 'tutor-records-filter-student',
                    className: 'tutor-input',
                    value: viewStudent,
                    disabled: formLocked,
                    onChange: (event) => selectViewStudent(event.target.value),
                  }, students.map(item => h('option', {
                    key: item.name,
                    value: item.name,
                  }, item.name))))
                : null,
              students.length > 0
                ? h('div', {
                  className: 'tutor-student-list',
                  role: 'group',
                  'aria-label': t('studentsLabel'),
                }, students.map(item => h('button', {
                  key: item.name,
                  type: 'button',
                  className: 'tutor-student-chip',
                  'aria-pressed': item.name === viewStudent,
                  disabled: formLocked,
                  onClick: () => selectViewStudent(item.name),
                },
                h('span', { className: 'tutor-chip-name' }, item.name),
                h('span', { className: 'tutor-chip-count' },
                  String(Array.isArray(item.records) ? item.records.length : 0)))))
                : null,
              recordNotice !== null
                ? h('p', {
                  className: 'tutor-notice tutor-record-notice',
                  role: recordNotice.tone === 'error' ? 'alert' : 'status',
                  'aria-live': 'polite',
                  'data-tone': recordNotice.tone,
                }, recordNotice.text)
                : null,
              renderRecords()
            )),
            h('div', { className: 'tutor-tab-panel', hidden: activeTab !== 'prep' },
              h(PrepPanel, {
                t,
                students,
                recordsLoading: loading,
                listPreps,
                generatePrep,
                savePrep,
                updatePrep,
                deletePrep,
              })),
            h('div', { className: 'tutor-tab-panel', hidden: activeTab !== 'commute' },
              h(CommutePanel, {
                t,
                students,
                evaluateCommute,
                saveMapToolsKey,
                listAddressBook,
                saveAddressBook,
              })),
            h('div', { className: 'tutor-tab-panel', hidden: activeTab !== 'schedule' },
              h(SchedulePanel, { t, students, listSchedule, saveSchedule })))))
    }

    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, dictionaries), 'tutor-records: dictionaries')
      const t = ctx.locale.bind(NS)

      ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main',
        key: PANEL_ID,
        locale: NS,
        inject: () => ({
          listRecords,
          addRecord,
          updateRecord,
          deleteRecord,
          generateNextPlan,
          listPreps,
          generatePrep,
          savePrep,
          updatePrep,
          deletePrep,
          evaluateCommute,
          saveMapToolsKey,
          listAddressBook,
          saveAddressBook,
          listSchedule,
          saveSchedule,
        }),
      }, RecordsPage))

      ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist',
        id: PANEL_ID,
        order: 20,
        label: () => t('panel'),
        locale: NS,
      }, SidebarIcon))
    }

    return {
      inject: ['slots', 'locale'],
      apply,
    }
  },
})
