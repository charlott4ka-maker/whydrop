// Ago Pro is a visual paywall until App Store purchases are connected.
import { useRouter } from "expo-router";
import { Heart, Infinity as InfinityIcon, Palette, Smartphone, UserRound, X } from "lucide-react-native";
import { useState } from "react";
import { ScrollView, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GlassPill, GlassRound } from "../components/Glass";
import { toast } from "../components/Toast";
import { Pill, Txt } from "../components/ui";
import { haptic } from "../lib/haptics";
import { premiumProvider, type PremiumPlan } from "../lib/premium";
import { C } from "../theme/tokens";

const BENEFITS = [
  { icon: UserRound, title: "Несколько профилей", detail: "Личное, работа и дом — у каждого свой список." },
  { icon: InfinityIcon, title: "Без ограничений", detail: "До 10 пунктов бесплатно, в Pro — сколько угодно." },
  { icon: Smartphone, title: "Виджет", detail: "Три ближайших пункта на домашнем экране." },
  { icon: Palette, title: "Иконки приложения", detail: "Выбери оформление, которое тебе нравится." },
  { icon: Heart, title: "Поддержать разработку", detail: "Ago делает один человек, без рекламы." },
];

export default function ProScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [plan, setPlan] = useState<PremiumPlan>("yearly");
  const [busy, setBusy] = useState(false);

  const restore = async () => {
    setBusy(true);
    const result = await premiumProvider.restore().catch(() => "unavailable" as const);
    setBusy(false);
    toast.info(result === "active" ? "Покупка восстановлена" : "Восстановление покупок пока не подключено");
  };

  const subscribe = async () => {
    setBusy(true);
    const result = await premiumProvider.purchase(plan).catch(() => "unavailable" as const);
    setBusy(false);
    if (result === "active") toast.success("Ago Pro подключён");
    else if (result === "unavailable") toast.info("Покупки пока не подключены");
  };

  return (
    <View className="flex-1 bg-bg">
      <View className="flex-row items-center justify-between px-4" style={{ paddingTop: insets.top + 8 }}>
        <GlassRound size={44} onPress={() => router.back()} label="Закрыть Ago Pro">
          <X size={19} color={C.t1} />
        </GlassRound>
        <GlassPill label="Восстановить покупку" onPress={restore} px={16} py={10}>
          <Txt className="font-m600 text-[15px]">Восстановить</Txt>
        </GlassPill>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center", paddingHorizontal: 24, paddingVertical: 20, gap: 22 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center">
          <View className="flex-row items-center gap-3">
            <Txt className="font-m800 text-[48px]" style={{ letterSpacing: -2 }}>Ago</Txt>
            <View className="rounded-full bg-white px-5 py-2.5">
              <Txt className="font-m800 text-[22px]" style={{ color: C.onLime }}>PRO</Txt>
            </View>
          </View>
          <Txt className="mt-3 text-center text-[17px] leading-6 text-t2">Больше возможностей и поддержка разработки.</Txt>
        </View>

        <View className="gap-5">
          {BENEFITS.map(({ icon: Icon, title, detail }) => (
            <View key={title} className="flex-row items-start gap-4">
              <Icon size={26} color={C.t1} absoluteStrokeWidth strokeWidth={1.7} style={{ marginTop: 2 }} />
              <View className="flex-1">
                <Txt className="font-m600 text-[17px]">{title}</Txt>
                <Txt className="mt-0.5 text-[14px] leading-5 text-t2">{detail}</Txt>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <View className="mx-4 rounded-sheet bg-card p-4" style={{ marginBottom: Math.max(insets.bottom, 12) + 8 }}>
        <View className="flex-row gap-3">
          <PlanCard selected={plan === "monthly"} title="Месяц" price="$2.99 / мес" onPress={() => setPlan("monthly")} />
          <PlanCard selected={plan === "yearly"} title="Год" price="$19.99 / год" badge="−44%" onPress={() => setPlan("yearly")} />
        </View>
        <Pill full loading={busy} onPress={subscribe}>
          Оформить подписку
        </Pill>
        <Txt className="mt-3 px-1 text-center text-[11px] leading-4 text-t3">
          Это предварительный экран: оплата и восстановление покупок ещё не подключены. Условия и цены будут подтверждены перед запуском подписки.
        </Txt>
      </View>
    </View>
  );
}

function PlanCard({ selected, title, price, badge, onPress }: { selected: boolean; title: string; price: string; badge?: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={() => {
        haptic("select");
        onPress();
      }}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={{ flex: 1, minHeight: 88, alignItems: "center", justifyContent: "center", borderRadius: 22, backgroundColor: C.card2, borderWidth: selected ? 2 : 1, borderColor: selected ? C.lime : "transparent", paddingHorizontal: 8, paddingTop: badge ? 8 : 12, paddingBottom: 12 }}
    >
      {badge ? <View className="absolute -top-3 rounded-full bg-lime px-3 py-1"><Txt className="font-m700 text-[12px] text-onLime">{badge}</Txt></View> : null}
      <Txt className={`font-m600 text-[16px] ${selected ? "text-lime" : ""}`}>{title}</Txt>
      <Txt className="mt-1 text-[13px] text-t2">{price}</Txt>
    </Pressable>
  );
}
