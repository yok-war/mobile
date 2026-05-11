import React, { useRef, useState, useEffect } from "react";
import { Image, StyleSheet, Text, View, Modal, Pressable, Animated } from "react-native";
import { Link, useRouter } from "expo-router";

type Room = {
  id: string;
  name: string;
  price: string;
  normalPrice?: string;
  size?: string;
  type?: string;
  status?: string;
  image?: any;
};

export default function RoomCard({ room, onEdit, onDelete, highlight }: { room: Room; onEdit?: (id: string) => void; onDelete?: (id: string) => void; highlight?: string; }) {
  const router = useRouter();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (confirmOpen) {
      Animated.timing(fade, { toValue: 1, duration: 180, useNativeDriver: true }).start();
    } else {
      Animated.timing(fade, { toValue: 0, duration: 120, useNativeDriver: true }).start();
    }
  }, [confirmOpen, fade]);

  function onConfirmDelete() {
    setConfirmOpen(false);
    if (onDelete) {
      onDelete(room.id);
      return;
    }
    // navigate to hapus page with id param
    try {
      router.push({ pathname: '/page/hapus', params: { id: room.id } } as any);
    } catch {
      // fallback to string route
      router.push((`/page/hapus?id=${room.id}`) as any);
    }
  }

  function escapeRegExp(s: string) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function renderHighlighted(text: string, query?: string) {
    if (!query) return text;
    const q = query.trim();
    if (!q) return text;
    const parts = text.split(new RegExp(`(${escapeRegExp(q)})`, "gi"));
    return (
      <>
        {parts.map((part, i) => {
          if (part.toLowerCase() === q.toLowerCase()) {
            return (
              <Text key={i} style={styles.highlightText}>
                {part}
              </Text>
            );
          }
          return <Text key={i}>{part}</Text>;
        })}
      </>
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.roomName}>{renderHighlighted(room.name, highlight)}</Text>
        <View style={styles.priceBadge}>
          <Text style={styles.priceText}>{room.price}</Text>
        </View>
      </View>

      <View style={styles.imageWrap}>
        {room.image && (
          <Image source={room.image} style={styles.cardImage} resizeMode="cover" />
        )}
        <View style={styles.statusPill}>
          <Text style={styles.statusText}>{room.status}</Text>
        </View>
      </View>

      <View style={styles.cardBody}>
        <View style={styles.infoLeft}>
          <Text style={styles.labelSmall}>Harga Normal</Text>
          <Text style={styles.priceSmall}>{room.normalPrice}</Text>
        </View>
        <View style={styles.infoCenter}>
          <Text style={styles.labelSmall}>Ukuran</Text>
          <Text style={styles.priceSmall}>{room.size}</Text>
        </View>
        <View style={styles.infoRight}>
          <Text style={styles.labelSmall}>Tipe</Text>
          <Text style={styles.priceSmall}>{room.type}</Text>
        </View>
      </View>

      <View style={styles.cardFooter}>
        {onEdit ? (
          <Pressable onPress={() => onEdit(room.id)} style={{ marginRight: 12 }}>
            <View style={styles.btnEdit}>
              <Text style={styles.btnEditText}>Edit</Text>
            </View>
          </Pressable>
        ) : (
          <Link href={`/page/edit?id=${room.id}`} style={{ marginRight: 12 }}>
            <View style={styles.btnEdit}>
              <Text style={styles.btnEditText}>Edit</Text>
            </View>
          </Link>
        )}
        <Pressable onPress={() => setConfirmOpen(true)}>
          <View style={styles.btnDelete}>
            <Text style={styles.btnDeleteText}>Delete</Text>
          </View>
        </Pressable>
      </View>
      <Modal transparent visible={confirmOpen} animationType="none">
        <Animated.View style={[styles.modalOverlay, { opacity: fade }]}>
          <Pressable style={styles.modalBackdrop} onPress={() => setConfirmOpen(false)} />
          <Animated.View style={[styles.modalContent, { transform: [{ scale: fade.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] }) }] }] }>
            <Text style={styles.modalTitle}>Konfirmasi Hapus</Text>
            <Text style={styles.modalText}>Apakah Anda yakin ingin menghapus {room.name}?</Text>
            <View style={styles.modalButtons}>
              <Pressable style={styles.modalButton} onPress={() => setConfirmOpen(false)}>
                <Text style={styles.modalButtonText}>Batal</Text>
              </Pressable>
              <Pressable style={[styles.modalButton, styles.modalButtonConfirm]} onPress={onConfirmDelete}>
                <Text style={[styles.modalButtonText, styles.modalButtonConfirmText]}>Hapus</Text>
              </Pressable>
            </View>
          </Animated.View>
        </Animated.View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 0,
    marginTop: 12,
    // shadow
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    overflow: "hidden",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  roomName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#16423C",
  },
  priceBadge: {
    backgroundColor: "#0D897A",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 18,
  },
  priceText: { color: "#fff", fontWeight: "700" },
  imageWrap: { width: "100%", height: 160, backgroundColor: "#eee" },
  cardImage: { width: "100%", height: "100%" },
  statusPill: {
    position: "absolute",
    left: 10,
    bottom: 10,
    backgroundColor: "rgba(13,137,122,0.95)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: { color: "#fff", fontWeight: "600", fontSize: 12 },
  cardBody: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  infoLeft: { flex: 1, paddingRight: 6 },
  infoCenter: { flex: 1, paddingHorizontal: 6, alignItems: "center" },
  infoRight: { flex: 1, paddingLeft: 6, alignItems: "flex-end" },
  labelSmall: { fontSize: 12, color: "#7a7a7a" },
  priceSmall: { fontSize: 14, color: "#16423C", fontWeight: "700", marginTop: 4 },
  cardFooter: { flexDirection: "row", justifyContent: "flex-end", padding: 10 },
  btnEdit: { backgroundColor: "#0D897A", paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  btnEditText: { color: "#fff", fontWeight: "700" },
  btnDelete: { backgroundColor: "transparent", borderWidth: 1, borderColor: "#e06464", paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  btnDeleteText: { color: "#e06464", fontWeight: "700" },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  modalBackdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  modalContent: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 18,
    elevation: 8,
  },
  modalTitle: { fontSize: 16, fontWeight: "700", color: "#16423C", marginBottom: 6 },
  modalText: { fontSize: 14, color: "#4b4b4b", marginBottom: 14 },
  modalButtons: { flexDirection: "row", justifyContent: "flex-end", gap: 8 },
  modalButton: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, backgroundColor: "#eef0ef" },
  modalButtonText: { color: "#16423C", fontWeight: "700" },
  modalButtonConfirm: { backgroundColor: "#e06464" },
  modalButtonConfirmText: { color: "#fff" },
  highlightText: {
    backgroundColor: "#FFF1A8",
    color: "#16423C",
    fontWeight: "700",
    paddingHorizontal: 2,
    borderRadius: 2,
  },
});
