package edu.ewha.java2;

import java.io.IOException;
import java.net.DatagramPacket;
import java.net.DatagramSocket;
import java.net.InetSocketAddress;
import java.util.HashSet;
import java.util.Set;

import org.springframework.stereotype.Component;

@Component
public class UdpDrawingServer implements Runnable {

    private static final int SERVER_PORT = 50024;
    private static final int BUFFER_SIZE = 1024;
    private static final Set<InetSocketAddress> clients = new HashSet<>();

    @Override
    public void run() {
        try (DatagramSocket serverSocket = new DatagramSocket(SERVER_PORT)) {
            System.out.println("UDP 그림 서버 시작됨 (포트 " + SERVER_PORT + ")");

            byte[] buffer = new byte[BUFFER_SIZE];

            while (true) {
                DatagramPacket packet = new DatagramPacket(buffer, buffer.length);
                serverSocket.receive(packet);

                String message = new String(packet.getData(), 0, packet.getLength());
                InetSocketAddress sender = new InetSocketAddress(packet.getAddress(), packet.getPort());

                if (!clients.contains(sender)) {
                    clients.add(sender);
                    System.out.println("클라이언트 등록: " + sender);
                }

                System.out.println("수신: " + message + " from " + sender);

                for (InetSocketAddress client : clients) {
                    if (!client.equals(sender)) {
                        DatagramPacket forwardPacket = new DatagramPacket(
                            message.getBytes(),
                            message.length(),
                            client.getAddress(),
                            client.getPort()
                        );
                        serverSocket.send(forwardPacket);
                    }
                }
            }
        } catch (IOException e) {
            System.err.println("서버 오류: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
