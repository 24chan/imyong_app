import * as Updates from 'expo-updates';
import { useState } from 'react';
import { Alert } from 'react-native';
import { Card, ListRow, Txt } from '../../components/ui';

/** 앱 판 정보 + '업데이트 지금 받기' (2026-12-01: 새 화면이 안 보일 때 바로 받게) */
export function AppVersionCard() {
  const [busy, setBusy] = useState(false);
  const id = Updates.updateId?.slice(0, 8) ?? '기본 판';
  const when = Updates.createdAt ? `${Updates.createdAt.getMonth() + 1}/${Updates.createdAt.getDate()} ${String(Updates.createdAt.getHours()).padStart(2, '0')}:${String(Updates.createdAt.getMinutes()).padStart(2, '0')}` : '-';
  const check = async () => {
    if (!Updates.isEnabled) {
      Alert.alert('여기서는 업데이트를 받을 수 없어요', '개발용 실행에서는 이 기능이 꺼져 있어요');
      return;
    }
    setBusy(true);
    try {
      const r = await Updates.checkForUpdateAsync();
      if (!r.isAvailable) {
        Alert.alert('최신 판이에요');
        return;
      }
      await Updates.fetchUpdateAsync();
      Alert.alert('새 판을 받았어요', '앱을 다시 시작할게요', [{ text: '확인', onPress: () => Updates.reloadAsync() }]);
    } catch (e) {
      Alert.alert('업데이트를 받지 못했어요', (e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <Card>
      <Txt variant="heading">앱 정보</Txt>
      <ListRow first icon="cloud-download-outline" cat="teal" label={busy ? '확인하는 중…' : '업데이트 지금 받기'} sub={`현재 판 ${id} · ${when} · ${Updates.channel ?? '-'}`} onPress={busy ? undefined : check} />
    </Card>
  );
}
