// Restore helpers deliberately accept only existing students assigned to the
// authenticated teacher; backup data cannot grant access to another classroom.
export async function validateBackup(db,backup,teacherId,classes){
 const fail=(message,status=400)=>{throw Object.assign(new Error(message),{status})};
 if(backup.format!=='chatgot-backup-v1'||backup.teacherId!==teacherId||!Array.isArray(backup.students)||!Array.isArray(backup.submissions)||!Array.isArray(backup.versions))fail('현재 교사의 백업 파일을 선택해 주세요.');
 const students=new Set();for(const st of backup.students){const current=await db.prepare('SELECT * FROM students WHERE id=?').bind(st.id).first();if(!current||!classes.includes(current.course_class)||current.student_number!==st.student_number||current.course_class!==st.course_class)fail('담당 명부와 일치하지 않는 학생이 있습니다.',403);students.add(st.id)}
 const submissions=new Set();for(const sub of backup.submissions){if(!students.has(sub.student_id))fail('담당 외 학생 자료가 포함되어 있습니다.',403);const current=await db.prepare('SELECT * FROM submissions WHERE id=? OR (student_id=? AND activity_id=?)').bind(sub.id,sub.student_id,sub.activity_id).first();if(current&&(current.id!==sub.id||current.updated_at>sub.updated_at||current.revision>sub.revision))fail('현재 기록이 백업보다 최신이거나 충돌합니다. 복원을 중단했습니다.',409);submissions.add(sub.id)}
 for(const v of backup.versions){if(!submissions.has(v.submission_id))fail('연결되지 않은 수정 이력이 있습니다.');const current=await db.prepare('SELECT * FROM submission_versions WHERE submission_id=? AND revision=?').bind(v.submission_id,v.revision).first();if(current&&(current.answers_json!==v.answers_json||current.photo_ids_json!==v.photo_ids_json))fail('동일 버전의 내용이 다릅니다. 복원을 중단했습니다.',409)}return true;
}
