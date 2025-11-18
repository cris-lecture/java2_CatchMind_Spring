package edu.ewha.java2;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.stereotype.Component;


@SpringBootApplication
public class CatchMindSpringApplication {

    public static void main(String[] args) {
        SpringApplication.run(CatchMindSpringApplication.class, args);
        System.out.println("서버 start! ");
    }

//    @Bean
//    public CommandLineRunner startUdpServer() {
//        return args -> {
//            Thread serverThread = new Thread(new UdpDrawingServer());
//            serverThread.setDaemon(true); // Spring 종료 시 같이 종료되도록 설정
//            serverThread.start();
//        };
//    }
}

