import { Stack, router } from "expo-router";
import React, { useEffect, useState, useRef } from "react";
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ViewStyle,
  EmitterSubscription,
  TouchableOpacity,
  Alert,
  PermissionsAndroid,
  TextInput,
  KeyboardAvoidingView,
  Pressable,
  FlatList,
} from "react-native";
import { useTheme } from "@/context/themeContext";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { HeaderOptions } from "../globals/headers";
import {
  EventType,
  VideoAspect,
  VideoResolution,
  ZoomVideoSdkUser,
  ZoomView,
  useZoom,
} from "@zoom/react-native-videosdk";
import { config } from "../config";
import generateJwt from "../utils/jwt";
import { MaterialIcons, Feather, Ionicons } from "@expo/vector-icons";

export default function TestVideoZoom() {
  const theme = useTheme();

  return (
    <View style={[styles.container]}>
      <Stack.Screen
        options={{
          headerShown: true,
          title: Platform.OS === "android" ? "test zoom" : "",
          headerStyle: {
            backgroundColor: "#212020",
          },
          headerTintColor: theme.colors.primary,
          headerBackTitle: "test zoom",
        }}
      />
      <VideoCall />
    </View>
  );
}

const VideoCall = () => {
  const theme = useTheme();
  const zoom = useZoom();
  const listeners = useRef<EmitterSubscription[]>([]);
  const scrollViewRef = useRef<ScrollView>(null);
  const [users, setUsersInSession] = useState<ZoomVideoSdkUser[]>([]);
  const [mainSpeakers, setMainSpeakers] = useState<ZoomVideoSdkUser[]>([]);
  const [otherParticipants, setOtherParticipants] = useState<
    ZoomVideoSdkUser[]
  >([]);
  const [isInSession, setIsInSession] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [hasPermissions, setHasPermissions] = useState(false);

  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    requestPermissions();
  }, []);

  useEffect(() => {
    console.log("🔄 Chat messages changed:", chatMessages.length, chatMessages);
  }, [chatMessages]);

  const requestPermissions = async () => {
    try {
      if (Platform.OS === "android") {
        const permissions = [
          PermissionsAndroid.PERMISSIONS.CAMERA,
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        ];

        const results = await PermissionsAndroid.requestMultiple(permissions);

        const cameraGranted =
          results[PermissionsAndroid.PERMISSIONS.CAMERA] === "granted";
        const micGranted =
          results[PermissionsAndroid.PERMISSIONS.RECORD_AUDIO] === "granted";

        console.log(
          "Permisos - Cámara:",
          cameraGranted,
          "Micrófono:",
          micGranted
        );

        if (!cameraGranted || !micGranted) {
          Alert.alert(
            "Permisos Necesarios",
            "Esta aplicación necesita permisos de cámara y micrófono para las videollamadas. Por favor, otorga los permisos en la configuración.",
            [{ text: "OK" }]
          );
        }

        setHasPermissions(cameraGranted && micGranted);
      } else {
        setHasPermissions(true);
      }
    } catch (error) {
      console.error("Error requesting permissions:", error);
      setHasPermissions(false);
    }
  };

  const sendMessage = async (message: string) => {
    if (!message.trim()) return;

    try {
      await zoom.chatHelper.sendChatToAll(message.trim());
      setNewMessage("");
      console.log("Mensaje enviado:", message);

      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    } catch (error) {
      console.error("Error enviando mensaje:", error);
      Alert.alert("Error", "No se pudo enviar el mensaje");
    }
  };

  const separateUsersByRole = async (allUsers: ZoomVideoSdkUser[]) => {
    const hosts: ZoomVideoSdkUser[] = [];
    const participants: ZoomVideoSdkUser[] = [];

    for (const user of allUsers) {
      try {
        const isHost = await user.getIsHost();
        const isManager = await user.getIsManager();

        if (isHost || isManager) {
          hosts.push(user);
        } else {
          participants.push(user);
        }
      } catch (error) {
        console.log("Error verificando rol de usuario:", error);
        participants.push(user);
      }
    }

    setMainSpeakers(hosts);
    setOtherParticipants(participants);
  };

  const toggleChat = () => {
    setShowChat(!showChat);

    if (!showChat) {
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 300);
    }
  };

  const join = async () => {
    if (!hasPermissions) {
      Alert.alert(
        "Permisos Requeridos",
        "Se necesitan permisos de cámara y micrófono para unirse a la sesión de video.",
        [
          { text: "Cancelar", style: "cancel" },
          { text: "Configurar Permisos", onPress: requestPermissions },
        ]
      );
      return;
    }

    try {
      setIsLoading(true);

      const token = await generateJwt(config.sessionName, config.roleType);

      const sessionJoin = zoom.addListener(
        EventType.onSessionJoin,
        async () => {
          console.log("Sesión iniciada exitosamente");
          const mySelf = new ZoomVideoSdkUser(await zoom.session.getMySelf());
          const remoteUsers = await zoom.session.getRemoteUsers();
          const allUsers = [mySelf, ...remoteUsers];
          setUsersInSession([mySelf, ...remoteUsers]);
          await separateUsersByRole(allUsers);
          setIsInSession(true);
          setIsLoading(false);

          try {
            const videoOn = await mySelf.videoStatus.isOn();
            const audioMuted = await mySelf.audioStatus.isMuted();
            console.log(
              "Estado inicial - Video:",
              videoOn,
              "Audio muted:",
              audioMuted
            );
            setIsVideoMuted(!videoOn);
            setIsAudioMuted(audioMuted);
          } catch (error) {
            console.error("Error verificando estado inicial:", error);
          }
        }
      );
      listeners.current.push(sessionJoin);

      const userJoin = zoom.addListener(EventType.onUserJoin, async (event) => {
        const { remoteUsers } = event;
        const mySelf = await zoom.session.getMySelf();
        const remote = remoteUsers.map((user) => new ZoomVideoSdkUser(user));
        const allUsers = [mySelf, ...remote];
        setUsersInSession(allUsers);
        await separateUsersByRole(allUsers);
      });
      listeners.current.push(userJoin);

      const userLeave = zoom.addListener(
        EventType.onUserLeave,
        async (event) => {
          const { remoteUsers } = event;
          const mySelf = await zoom.session.getMySelf();
          const remote = remoteUsers.map((user) => new ZoomVideoSdkUser(user));
          const allUsers = [mySelf, ...remote];
          setUsersInSession(allUsers);
          await separateUsersByRole(allUsers);
        }
      );
      listeners.current.push(userLeave);

      const chatNewMessage = zoom.addListener(
        EventType.onChatNewMessageNotify,
        (event) => {
          console.log("Nuevo mensaje de chat:", event);

          const messageData = {
            messageId: event.messageID || Date.now().toString(),
            senderId: event.senderUser?.userId || event.senderId,
            senderName: event.senderUser?.userName || event.senderName,
            message: event.content || event.message,
            timestamp: event.timestamp || Date.now(),
            isPrivate: !event.isChatToAll,
            receiverId: event.receiverId,
            isSelfSend: event.isSelfSend || false,
          };

          console.log("Mensaje procesado:", messageData);

          setChatMessages((prevMessages) => {
            const newMessages = [...prevMessages, messageData];
            console.log("Lista de mensajes actualizada:", newMessages);

            setTimeout(() => {
              scrollViewRef.current?.scrollToEnd({ animated: true });
            }, 100);

            return newMessages;
          });
        }
      );
      listeners.current.push(chatNewMessage);

      const userVideo = zoom.addListener(
        EventType.onUserVideoStatusChanged,
        async (event) => {
          console.log("Cambio en estado del video:", event);
          const { changedUsers } = event;
          const mySelf = new ZoomVideoSdkUser(await zoom.session.getMySelf());
          const userChanged = changedUsers.find(
            (user) => user.userId === mySelf.userId
          );
          if (userChanged) {
            const videoOn = await mySelf.videoStatus.isOn();
            console.log("Video ahora está:", videoOn ? "encendido" : "apagado");
            setIsVideoMuted(!videoOn);
          }
        }
      );
      listeners.current.push(userVideo);

      const userAudio = zoom.addListener(
        EventType.onUserAudioStatusChanged,
        async (event) => {
          console.log("Cambio en estado del audio:", event);
          const { changedUsers } = event;
          const mySelf = new ZoomVideoSdkUser(await zoom.session.getMySelf());
          const userChanged = changedUsers.find(
            (user) => user.userId === mySelf.userId
          );
          if (userChanged) {
            const audioMuted = await mySelf.audioStatus.isMuted();
            console.log(
              "Audio ahora está:",
              audioMuted ? "silenciado" : "activo"
            );
            setIsAudioMuted(audioMuted);
          }
        }
      );
      listeners.current.push(userAudio);

      const sessionLeave = zoom.addListener(EventType.onSessionLeave, () => {
        setIsInSession(false);
        setUsersInSession([]);
        setIsLoading(false);
        setChatMessages([]);
        setShowChat(false);

        sessionLeave.remove();
      });

      console.log("Uniéndose a la sesión con permisos:", hasPermissions);
      await zoom.joinSession({
        sessionName: config.sessionName,
        sessionPassword: config.sessionPassword,
        token: token,
        userName: config.displayName,
        audioOptions: {
          connect: true,
          mute: true,
          autoAdjustSpeakerVolume: false,
        },
        videoOptions: { localVideoOn: hasPermissions },
        sessionIdleTimeoutMins: config.sessionIdleTimeoutMins,
      });
    } catch (error) {
      console.error("Error joining session:", error);
      setIsLoading(false);
      Alert.alert("Error", "No se pudo unir a la sesión de video");
    }
  };

  const leaveSession = () => {
    zoom.leaveSession(false);
    setIsInSession(false);
    listeners.current.forEach((listener) => listener.remove());
    listeners.current = [];
  };

  const onPressAudio = async () => {
    try {
      const mySelf = await zoom.session.getMySelf();
      const muted = await mySelf.audioStatus.isMuted();
      muted
        ? await zoom.audioHelper.unmuteAudio(mySelf.userId)
        : await zoom.audioHelper.muteAudio(mySelf.userId);
    } catch (error) {
      console.error("Error toggling audio:", error);
    }
  };

  const onPressVideo = async () => {
    try {
      if (!hasPermissions) {
        Alert.alert(
          "Permisos de Cámara",
          "Se necesitan permisos de cámara para activar el video.",
          [
            { text: "Cancelar", style: "cancel" },
            { text: "Configurar Permisos", onPress: requestPermissions },
          ]
        );
        return;
      }

      console.log("Cambiando estado del video...");
      const mySelf = await zoom.session.getMySelf();
      const videoOn = await mySelf.videoStatus.isOn();

      console.log("Estado actual del video:", videoOn);

      if (videoOn) {
        await zoom.videoHelper.stopVideo();
      } else {
        await zoom.videoHelper.startVideo();
      }
    } catch (error) {
      console.error("Error toggling video:", error);
      Alert.alert(
        "Error",
        "No se pudo cambiar el estado del video. Verifica los permisos de cámara."
      );
    }
  };

  if (isLoading) {
    return (
      <View
        style={[
          styles.centerContainer,
          { backgroundColor: theme.colors.background },
        ]}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={[styles.loadingText, { color: theme.colors.text }]}>
          Conectando a la sesión...
        </Text>
      </View>
    );
  }

  console.log(otherParticipants.length, " otros participantes");
  return isInSession ? (
    <View style={[styles.sessionContainer]}>
      <View style={styles.videoContainer}>
        {otherParticipants.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.participantsList}
            contentContainerStyle={{ paddingHorizontal: 8 }}
          >
            {otherParticipants.map((item) => (
              <View key={item.userId} style={styles.thumbnailContainer}>
                <ZoomView
                  userId={item.userId}
                  fullScreen
                  videoAspect={VideoAspect.PanAndScan}
                  style={styles.thumbnailVideo}
                />
                <View style={styles.thumbnailNameOverlay}>
                  <Text
                    style={styles.thumbnailNameText}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {item.userName}
                  </Text>
                </View>
              </View>
            ))}
          </ScrollView>
        )}
        <View style={styles.mainVideosContainer}>
          {mainSpeakers.map((speaker) => (
            <View style={styles.userVideoContainer} key={speaker.userId}>
              <ZoomView
                style={styles.zoomView}
                userId={speaker.userId}
                fullScreen
                videoAspect={VideoAspect.PanAndScan}
                videoResolution={VideoResolution.Resolution1080P}
              />

              <View style={styles.videoOverlay}>
                <View style={styles.nameTag}>
                  <Text
                    style={styles.nameText}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {speaker.userName}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.chatSection}>
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesList}
          showsVerticalScrollIndicator={true}
          onContentSizeChange={() => {
            scrollViewRef.current?.scrollToEnd({ animated: true });
          }}
        >
          {chatMessages.length === 0 ? (
            <View style={styles.emptyChat}>
              <Text
                style={[styles.emptyChatText, { color: theme.colors.text }]}
              >
                No hay mensajes aún. ¡Escribe el primero!
              </Text>
            </View>
          ) : (
            chatMessages.map((msg, index) => {
              console.log("Renderizando mensaje:", msg);
              return (
                <View
                  key={msg.messageId || index}
                  style={[
                    styles.messageContainer,
                    msg.isSelfSend
                      ? styles.selfMessageContainer
                      : styles.otherMessageContainer,
                  ]}
                >
                  <View
                    style={[
                      styles.messageBubble,
                      msg.isSelfSend
                        ? styles.selfMessageBubble
                        : styles.otherMessageBubble,
                      {
                        backgroundColor: msg.isSelfSend ? "#7b7b7b" : "#323232",
                      },
                    ]}
                  >
                    {!msg.isSelfSend && (
                      <Text
                        style={[
                          styles.messageSender,
                          { color: theme.colors.primary || "#007AFF" },
                        ]}
                      >
                        {msg.senderName || "Usuario"}
                      </Text>
                    )}

                    <Text
                      style={[
                        styles.messageText,
                        {
                          color: msg.isSelfSend
                            ? "#FFFFFF"
                            : theme.colors.text || "#FFFFFF",
                        },
                      ]}
                    >
                      {msg.message}
                    </Text>

                    <Text
                      style={[
                        styles.messageTime,
                        {
                          color: msg.isSelfSend
                            ? "#FFFFFF80"
                            : (theme.colors.text || "#FFFFFF") + "80",
                        },
                      ]}
                    >
                      {new Date(msg.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </Text>
                  </View>
                </View>
              );
            })
          )}
        </ScrollView>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={[styles.messageInputContainer]}
        >
          <View style={styles.messageInput}>
            <TextInput
              style={[
                styles.textInput,
                {
                  backgroundColor: theme.colors.inputTitle,
                  color: theme.colors.background,
                },
              ]}
              value={newMessage}
              onChangeText={setNewMessage}
              placeholder="Escribe un mensaje..."
              placeholderTextColor={theme.colors.text + "60"}
              multiline
              maxLength={500}
            />
            <TouchableOpacity
              style={[
                styles.sendButton,
                { backgroundColor: theme.colors.primary },
                !newMessage.trim() && {
                  backgroundColor: "#7b7b7b",
                },
              ]}
              onPress={() => sendMessage(newMessage)}
              disabled={!newMessage.trim()}
            >
              <MaterialIcons name="send" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </View>
      <View style={styles.controlsSection}>
        <TouchableOpacity
          style={[styles.sendButton, { backgroundColor: theme.colors.error }]}
          onPress={leaveSession}
        >
          <MaterialIcons name="call-end" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.sendButton,
            { backgroundColor: theme.colors.background },
          ]}
          onPress={onPressAudio}
        >
          <MaterialIcons
            name={isAudioMuted ? "mic-off" : "mic"}
            size={24}
            color={isAudioMuted ? "#fff" : theme.colors.primary}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.sendButton,
            { backgroundColor: theme.colors.background },
          ]}
          onPress={onPressVideo}
        >
          <MaterialIcons
            name={isVideoMuted ? "videocam-off" : "videocam"}
            size={24}
            color={isVideoMuted ? "#fff" : theme.colors.primary}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.sendButton,
            { backgroundColor: theme.colors.background },
          ]}
          onPress={() => {}}
        >
          <MaterialIcons name="people-alt" size={24} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.sendButton,
            { backgroundColor: theme.colors.background },
          ]}
          onPress={() => {}}
        >
          <MaterialIcons name="more-horiz" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  ) : (
    <View
      style={[
        styles.centerContainer,
        { backgroundColor: theme.colors.background },
      ]}
    >
      <Text style={[styles.heading, { color: theme.colors.text }]}>
        Zoom Video SDK
      </Text>
      <Text style={[styles.subheading, { color: theme.colors.text }]}>
        React Native Test
      </Text>
      <Text
        style={[
          styles.permissionStatus,
          {
            color: hasPermissions ? "#4CAF50" : "#f01040",
          },
        ]}
      >
        Permisos: {hasPermissions ? "✅ Otorgados" : "❌ Pendientes"}
      </Text>
      <View style={styles.spacer} />
      <Pressable
        onPress={join}
        style={[styles.button, { backgroundColor: theme.colors.primary }]}
      >
        <Text style={{ color: theme.colors.background, fontSize: 16 }}>
          Unirse a Sesión
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  sessionContainer: {
    flex: 1,
    padding: 10,
    position: "relative",
  },
  videoContainer: {
    flex: 3,
    padding: 4,
    justifyContent: "center",
    gap: 10,
  },
  zoomView: {
    flex: 1,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  subheading: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: "center",
  },
  loadingText: {
    fontSize: 16,
    marginTop: 16,
    textAlign: "center",
  },
  spacer: {
    height: 30,
  },
  button: {
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 120,
  },
  permissionStatus: {
    fontSize: 14,
    marginBottom: 10,
    textAlign: "center",
    fontWeight: "500",
  },
  messagesList: {
    flex: 1,
    padding: 10,
  },
  messageContainer: {
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 18,
  },
  messageTime: {
    fontSize: 10,
    marginTop: 4,
    textAlign: "right",
  },
  messageInputContainer: {
    borderTopWidth: 1,
  },
  messageInput: {
    flexDirection: "row",
    padding: 10,
    alignItems: "flex-end",
  },
  textInput: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
    maxHeight: 100,
    fontSize: 16,
  },
  sendButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    justifyContent: "center",
  },
  selfMessageContainer: {
    alignItems: "flex-end",
  },
  otherMessageContainer: {
    alignItems: "flex-start",
  },
  messageBubble: {
    maxWidth: "80%",
    minWidth: "20%",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 16,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    marginBottom: 10,
  },
  selfMessageBubble: {
    borderBottomRightRadius: 4,
    marginLeft: 40,
  },
  otherMessageBubble: {
    borderBottomLeftRadius: 4,
    marginRight: 40,
  },
  messageSender: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 2,
    letterSpacing: 0.2,
  },
  emptyChat: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyChatText: {
    fontSize: 14,
    textAlign: "center",
    fontStyle: "italic",
  },
  chatSection: {
    flex: 2,
    paddingHorizontal: 8,
  },
  controlsSection: {
    minHeight: 60,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#333",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  mainVideosContainer: {
    flex: 1,
    flexDirection: "row",
    marginBottom: 10,
  },
  participantsList: {
    maxHeight: 120,
  },
  videoOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    pointerEvents: "none",
  },
  nameTag: {
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: "flex-start",
  },
  nameText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    textShadowColor: "rgba(0, 0, 0, 0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  userVideoContainer: {
    flex: 1,
    marginBottom: 10,
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
  },
  thumbnailContainer: {
    position: "relative",
    marginHorizontal: 4,
    overflow: "hidden",
    minHeight: 120,
    minWidth: 100,
  },
  thumbnailVideo: {
    width: 100,
    height: 120,
    borderRadius: 8,
  },
  thumbnailNameOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    minWidth: 40,
  },
  thumbnailNameText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "left",
  },
});
